import { env } from "@/lib/config/env";

// App-wide constants and overridable defaults

export const REQUEST_ID_HEADER = "x-request-id";

export const OPENAI_URL = env().OPENAI_BASE_URL ?? "https://api.openai.com/v1";
export const OPENAI_API_KEY = env().OPENAI_API_KEY;
export const OPENAI_MODEL = env().OPENAI_MODEL ?? "gpt-4o-mini";
export const OPENAI_EMBEDDING_MODEL = env().OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";

export const QDRANT_URL = env().QDRANT_URL ?? "http://localhost:6333";
export const QDRANT_API_KEY = env().QDRANT_API_KEY;
export const QDRANT_COLLECTION = env().QDRANT_COLLECTION ?? "rag_docs";

export const SSE_EVENT_MESSAGE = "message" as const;
export const SSE_EVENT_DONE = "done" as const;
export const SSE_EVENT_ERROR = "error" as const;

export type SseEvent = typeof SSE_EVENT_MESSAGE | typeof SSE_EVENT_DONE | typeof SSE_EVENT_ERROR;
