export type SseSender = (event: string, data: string) => Promise<void>;

export async function streamSSE(handler: (send: SseSender) => Promise<void>): Promise<Response> {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const send: SseSender = async (event, data) => {
        const payload = `event: ${event}\ndata: ${data}\n\n`;
        controller.enqueue(encoder.encode(payload));
      };
      try {
        await handler(send);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}
