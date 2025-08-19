type JsonBody = Record<string, unknown> | Array<unknown> | string | number | boolean | null;

function json(body: JsonBody, init?: ResponseInit): Response {
  return new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
    ...init,
  });
}

export function jsonOk(body: JsonBody): Response {
  return json(body, { status: 200 });
}

export function jsonBadRequest(body: JsonBody): Response {
  return json(body, { status: 400 });
}

export function jsonServerError(body: JsonBody): Response {
  return json(body, { status: 500 });
}
