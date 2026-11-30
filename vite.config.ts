import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { createEventsHandler } from './server/notion-events.mjs';

/** Serves GET /api/events (live Notion data) from `npm run dev` and `npm run preview`. */
function notionEventsApi(apiKey: string | undefined): Plugin {
  const handler = createEventsHandler({ apiKey });
  const middleware = async (
    req: import('node:http').IncomingMessage,
    res: import('node:http').ServerResponse,
    next: () => void,
  ) => {
    if (!req.url || new URL(req.url, 'http://localhost').pathname !== '/api/events') return next();
    try {
      const response = await handler(
        new Request(new URL(req.url, 'http://localhost'), { method: req.method }),
      );
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(req.method === 'HEAD' ? undefined : await response.text());
    } catch (e) {
      console.error(e);
      res.statusCode = 500;
      res.end();
    }
  };
  return {
    name: 'notion-events-api',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  };
}

export default defineConfig(({ mode }) => {
  // Third arg '' loads non-VITE_ variables too. They stay in Node; only VITE_ ones reach the client.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), notionEventsApi(env.NOTION_API_KEY)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  };
});
