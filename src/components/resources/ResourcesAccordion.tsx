import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import './ResourcesAccordion.css';

export type ResourceIcon =
  'calendar' | 'arrow' | 'wallet' | 'checklist' | 'camera' | 'briefcase' | 'chat' | 'server';

export type ResourceSection = {
  id: string;
  /** Short label used in the "On this page" list; falls back to `title`. */
  navLabel?: string;
  title: string;
  subtitle: string;
  icon: ResourceIcon;
  /** Bookmarks listed (smaller, indented) under this section. `id` must match a `<Topic id>` inside `content`. */
  subsections?: readonly { id: string; label: string }[];
  content: ReactNode;
};

type ResourcesAccordionProps = {
  sections: readonly ResourceSection[];
  /** Section ids open on first render. */
  defaultOpen?: readonly string[];
};

const iconPaths: Record<ResourceIcon, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  wallet: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  checklist: (
    <>
      <path d="M9 11l3 3 8-8" />
      <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
};

export default function ResourcesAccordion({
  sections,
  defaultOpen = [],
}: ResourcesAccordionProps) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(defaultOpen));

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Scroll-spy: the section crossing a line near the top of the viewport is "active".
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{ top: number; height: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(`sec-${s.id}`);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActiveId(current);

      // Which bookmark inside the current section has passed the line. Collapsed sections
      // have no layout, so skip elements that aren't rendered.
      let currentSub: string | null = null;
      const subs = sections.find((s) => s.id === current)?.subsections ?? [];
      for (const sub of subs) {
        const el = document.getElementById(`sub-${sub.id}`);
        if (el && el.getClientRects().length > 0 && el.getBoundingClientRect().top <= line) {
          currentSub = sub.id;
        }
      }
      setActiveSub(currentSub);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  // Slide the highlight to the active link (re-measured on resize since labels can wrap).
  useEffect(() => {
    const measure = () => {
      const key = activeSub ? `sub-${activeSub}` : activeId ? `sec-${activeId}` : null;
      const link = key ? listRef.current?.querySelector<HTMLElement>(`[data-key="${key}"]`) : null;
      setIndicator(link ? { top: link.offsetTop, height: link.offsetHeight } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeId, activeSub, open]);

  // Arriving with a #section (e.g. from the footer) opens that section, then scrolls to it.
  const { hash } = useLocation();
  const target = hash.slice(1);
  const hashOwner = target.startsWith('sec-')
    ? sections.find((s) => `sec-${s.id}` === target)
    : sections.find((s) => s.subsections?.some((sub) => `sub-${sub.id}` === target));

  // Adjust state while rendering (not in an effect) when the hash changes.
  const [handledHash, setHandledHash] = useState('');
  if (hash !== handledHash) {
    setHandledHash(hash);
    if (hashOwner) setOpen((prev) => new Set(prev).add(hashOwner.id));
  }

  useEffect(() => {
    if (!target || !hashOwner) return;
    const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [target, hashOwner]);

  const reveal = (id: string) => setOpen((prev) => new Set(prev).add(id));

  return (
    <div className="resources">
      <nav className="resources__jump" aria-label="On this page">
        <p className="resources__jump-title">On this page</p>
        <div className="resources__jump-list" ref={listRef}>
          <span
            className={`resources__jump-indicator${indicator ? ' is-visible' : ''}`}
            style={
              indicator
                ? ({
                    transform: `translateY(${indicator.top}px)`,
                    height: indicator.height,
                  } as CSSProperties)
                : undefined
            }
            aria-hidden="true"
          />
          {sections.map((s) => (
            <Fragment key={s.id}>
              <a
                data-key={`sec-${s.id}`}
                className={`resources__jump-link${activeId === s.id ? ' is-active' : ''}`}
                href={`#sec-${s.id}`}
                aria-current={activeId === s.id && !activeSub ? 'location' : undefined}
                onClick={() => reveal(s.id)}
              >
                {s.navLabel ?? s.title}
              </a>
              {open.has(s.id) &&
                s.subsections?.map((sub) => (
                  <a
                    key={sub.id}
                    data-key={`sub-${sub.id}`}
                    className={`resources__jump-link resources__jump-link--sub${
                      activeSub === sub.id ? ' is-active' : ''
                    }`}
                    href={`#sub-${sub.id}`}
                    aria-current={activeSub === sub.id ? 'location' : undefined}
                    onClick={() => reveal(s.id)}
                  >
                    {sub.label}
                  </a>
                ))}
            </Fragment>
          ))}
        </div>
      </nav>

      <div className="resources__main">
        <div className="resources__toolbar">
          <button
            type="button"
            className="resources__pill resources__pill--filled"
            onClick={() => setOpen(new Set(sections.map((s) => s.id)))}
          >
            Expand all
          </button>
          <button type="button" className="resources__pill" onClick={() => setOpen(new Set())}>
            Collapse all
          </button>
        </div>

        {sections.map((s) => {
          const isOpen = open.has(s.id);
          return (
            <section
              key={s.id}
              id={`sec-${s.id}`}
              className={`resources__section${isOpen ? ' is-open' : ''}`}
            >
              <h2 className="resources__section-heading">
                <button
                  type="button"
                  className="resources__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`body-${s.id}`}
                  onClick={() => toggle(s.id)}
                >
                  <span className="resources__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {iconPaths[s.icon]}
                    </svg>
                  </span>
                  <span className="resources__titles">
                    <span className="resources__title">{s.title}</span>
                    <span className="resources__subtitle">{s.subtitle}</span>
                  </span>
                  <svg
                    className="resources__chevron"
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </h2>
              <div id={`body-${s.id}`} className="resources__body" hidden={!isOpen}>
                {s.content}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
