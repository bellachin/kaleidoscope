// Types for notion-events.mjs (imported by vite.config.ts).

interface Logger {
  info?: (...args: unknown[]) => void;
  warn?: (...args: unknown[]) => void;
  error?: (...args: unknown[]) => void;
}

export interface FetchEventsResult {
  data: {
    generated: string;
    semester: { name: string; start: string; end: string } | null;
    events: Record<string, unknown>[];
  };
  errors: { source: string; error: Error }[];
}

export declare class NotionError extends Error {
  status: number;
}

export declare function fetchEvents(options?: {
  apiKey?: string;
  all?: boolean;
  log?: Logger;
}): Promise<FetchEventsResult>;

export declare function createEventsHandler(options?: {
  apiKey?: string;
  ttlSeconds?: number;
  log?: Logger;
}): (request: Request) => Promise<Response>;
