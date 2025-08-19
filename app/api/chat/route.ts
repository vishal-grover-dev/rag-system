import { streamSSE } from "../../../lib/sse";
import { jsonBadRequest } from "@/lib/api/respond";
import { z } from "zod";
import { SSE_EVENT_DONE, SSE_EVENT_MESSAGE } from "@/lib/app.constant";
import type { SseSender } from "../../../lib/sse";

export const runtime = "nodejs";

const ChatRequestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["system", "user", "assistant"]),
      content: z.string(),
    })
  ),
  stream: z.boolean().default(true),
});

export async function POST(req: Request): Promise<Response> {
  const body = await req.json().catch(() => null);
  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonBadRequest({ error: "Invalid request", issues: parsed.error.flatten() });
  }

  if (!parsed.data.stream) {
    return new Response(JSON.stringify({ reply: "stub" }), {
      headers: { "content-type": "application/json" },
    });
  }

  return streamSSE(async (send: SseSender) => {
    await send(SSE_EVENT_MESSAGE, "hello");
    await send(SSE_EVENT_DONE, "");
  });
}
