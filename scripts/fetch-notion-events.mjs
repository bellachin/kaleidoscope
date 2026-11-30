#!/usr/bin/env node
// Writes a snapshot of the Notion events to src/data/events.json.
//
//   npm run events                  # current semester only
//   npm run events -- --all         # every semester
//
// The site fetches live events from /api/events (see docs/NOTION_CALENDAR.md). This snapshot is
// bundled into the build so the calendar renders instantly and still works if the API is down.
//
// Needs NOTION_API_KEY in .env (never a VITE_ variable: those ship to the browser).

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchEvents } from '../server/notion-events.mjs';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/events.json');

async function main() {
  const apiKey = (process.env.NOTION_API_KEY || '').trim();
  if (!apiKey) {
    console.error(
      'NOTION_API_KEY is not set. Add it to .env (see docs/NOTION_CALENDAR.md). events.json was not changed.',
    );
    process.exit(1);
  }

  const { data, errors } = await fetchEvents({ apiKey, all: process.argv.includes('--all') });
  if (errors.length) {
    // Writing now would publish a calendar with a whole source missing (or empty).
    console.error(
      `\n${errors.map((e) => e.source).join(' and ')} couldn't be read, so events.json was not changed.`,
    );
    process.exit(1);
  }
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`Wrote ${data.events.length} events to ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
