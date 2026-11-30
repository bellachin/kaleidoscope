import { useSyncExternalStore } from 'react';
import { type EventsData, eventsData as bundled } from '@/lib/events';

const ENDPOINT = '/api/events';
/** How often an open, visible tab re-checks Notion. The server caches for 30s. */
const POLL_MS = 60_000;

export interface LiveEventsData extends EventsData {
  /** true once data has come from /api/events, false while showing the bundled snapshot */
  live: boolean;
}

// One store for the whole app so the homepage and /events share a single poller.
let snapshot: LiveEventsData = { ...bundled, live: false };
let lastBody = '';
const listeners = new Set<() => void>();
let inflight: Promise<void> | null = null;
let timer: ReturnType<typeof setInterval> | undefined;

function refresh() {
  inflight ??= (async () => {
    try {
      const r = await fetch(ENDPOINT, { headers: { Accept: 'application/json' } });
      if (!r.ok) return; // 503 = no key configured, 502 = Notion down: keep what we have
      const body = await r.text();
      const data = JSON.parse(body) as EventsData;
      if (!Array.isArray(data?.events) || (snapshot.live && body === lastBody)) return;
      lastBody = body;
      snapshot = { ...data, sample: false, live: true };
      listeners.forEach((l) => l());
    } catch {
      // Offline, or a static host with no /api: the bundled snapshot stays on screen.
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

const onVisible = () => {
  if (document.visibilityState === 'visible') void refresh();
};

function start() {
  void refresh();
  timer = setInterval(onVisible, POLL_MS);
  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('focus', onVisible);
  window.addEventListener('online', onVisible);
}

function stop() {
  clearInterval(timer);
  document.removeEventListener('visibilitychange', onVisible);
  window.removeEventListener('focus', onVisible);
  window.removeEventListener('online', onVisible);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) start();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}

/**
 * Events from Notion, kept up to date while the page is open.
 *
 * Renders the bundled src/data/events.json immediately, then swaps in live data from
 * /api/events and re-checks every minute and whenever the tab regains focus.
 */
export function useEvents(): LiveEventsData {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => snapshot,
  );
}
