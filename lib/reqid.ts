import crypto from "node:crypto";

const HEADER = "x-request-id";

export function ensureRequestId(req: Request): { id: string; headers: Headers } {
  const headers = new Headers(req.headers);
  let id = headers.get(HEADER) ?? "";
  if (!id) {
    id = crypto.randomUUID();
    headers.set(HEADER, id);
  }
  return { id, headers };
}

export function getRequestId(res: Response): string | null {
  return res.headers.get(HEADER);
}
