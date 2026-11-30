# Notion Calendar Integration

**Owner (research + API setup):** Janet
**Calendar component:** done on branch `feature/notion-calendar` (`/events` page, homepage cards)
**Target:** working with real Notion data by **Dec 4**

## How it works

```
                         ┌── GET /api/events (live, cached 30s) ──┐
Notion databases ──(NOTION_API_KEY, server only)──┤                                        ├──> React site
                         └── npm run events ──> src/data/events.json (bundled snapshot) ──┘
```

- The site **never calls Notion from the browser**. Notion's API blocks browser requests (CORS), and
  anything in the frontend bundle is public, so the token would leak.
- **Live data:** `server/notion-events.mjs` holds the Notion logic. Its `createEventsHandler()` serves
  `GET /api/events`:
  - `npm run dev` / `npm run preview`: served by a Vite plugin in `vite.config.ts`, reading
    `NOTION_API_KEY` from `.env`.
  - Production: `api/events.mjs` is a Vercel serverless function. Other hosts (Netlify, Cloudflare)
    can reuse the same Web-standard handler (see the comment in that file). Set `NOTION_API_KEY` in
    the host's environment settings.
  - Responses are cached for 30 seconds, and concurrent requests share one Notion pull, so traffic
    doesn't hit Notion's rate limit. If Notion fails or a source can't be read, the last good result
    is served instead of a half-empty calendar.
- **In the browser:** `src/hooks/useEvents.ts` renders the bundled snapshot right away, then swaps in
  `/api/events` data. It re-checks every 60 seconds while the tab is visible, and again when the tab
  regains focus. A Notion edit shows up on open pages within about a minute, with no redeploy.
- **Fallback:** if `/api/events` is unavailable (no key set, a static-only host, offline), the site
  keeps showing `src/data/events.json`. Refresh that with `npm run events` before a deploy so the
  fallback isn't stale. It holds **sample events** until the first sync.

What the script pulls (same logic as the Python script the Kaleidoscope team shared):

| Source              | Notion ID                             | Filter                |
| ------------------- | ------------------------------------- | --------------------- |
| Kaleidoscope Events | data source `303de33c-…-000b55454255` | none                  |
| Club Events         | page `2f0de33c-…-e7c58f0cfef5`        | `Status` = `Approved` |

- Only the **current semester** is kept: the row with `Type = Semester` and `Current Semester`
  checked. If there's no such row, it falls back to Sept–Dec / Jan–Apr / May–Aug.
- Duplicates are removed. An event counts as a duplicate when it has the same date and the same
  club names in any order, e.g. "C4C & Sandbox - X" and "Sandbox and C4C - X".
- **Only public-safe fields** are written to the JSON: title, dates/times, calendar, and `Location`
  / `Description` if those columns exist. Contact info, budgets and request notes stay in Notion.

## Janet's research checklist

1. **Get access.** Confirm you can create an integration in the Kaleidoscope Notion workspace. You
   need workspace owner or admin rights, or someone with them has to make it for you.
2. **Create the token.** Go to https://app.notion.com/developers/tokens and create an internal
   integration (read content only). Copy the secret.
3. **Connect the integration to both databases.** In Notion, open each source page, then
   `•••` → **Connections** → add the integration. Without this the API returns 404.
4. **Run it locally:**
   ```bash
   cp .env.example .env      # then paste the token after NOTION_API_KEY=
   npm run events
   npm run dev               # open http://localhost:5173/events
   ```
5. **Check the column names** against the constants at the top of the script: `Date`, `Event Date`,
   `Status`, `Type`, `Current Semester`, plus `Location` / `Description`. Rename the constants in the
   script if Notion uses different names. Don't rename the Notion columns.
6. **Check live mode:** with `.env` set, `npm run dev`, open `/events`, edit an event in Notion,
   and within about a minute the calendar updates and the footer says "Live from Notion".
7. **Production:** set `NOTION_API_KEY` in the host's environment variables. If the host isn't
   Vercel, port `api/events.mjs` (a few lines).

**Never** commit `.env` (it's already gitignored) or name the variable `VITE_NOTION_API_KEY`. Vite
puts every `VITE_` variable into the public JavaScript.

## Scope for Dec 4

**Feasible.** The live endpoint, fetch script, calendar UI, route, and homepage wiring are already built and pass
typecheck, lint and build. What's left is mostly access and config, not code:

| Task                                    | Est.    | Risk                                     |
| --------------------------------------- | ------- | ---------------------------------------- |
| Token + connect integration (steps 1–3) | < 1 hr  | **Blocked if no workspace admin access** |
| First real sync + fix column names      | 1–2 hrs | Low                                      |
| Live `/api/events` on the host          | < 1 hr  | Medium (depends on hosting)              |

The Python script's no-key "public pages" mode uses Notion's undocumented internal API
(`/api/v3`), which can break without notice. It was intentionally **not** ported.
