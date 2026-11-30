// Production endpoint for GET /api/events as a Vercel serverless function.
// Set NOTION_API_KEY in the host's environment variables (not as VITE_NOTION_API_KEY).
//
// Other hosts take the same Web-standard handler, e.g. Netlify Functions:
//   export default createEventsHandler({ apiKey: process.env.NOTION_API_KEY });
//   export const config = { path: '/api/events' };

import { createEventsHandler } from '../server/notion-events.mjs';

const handler = createEventsHandler({ apiKey: process.env.NOTION_API_KEY });

export function GET(request) {
  return handler(request);
}

export function HEAD(request) {
  return handler(request);
}
