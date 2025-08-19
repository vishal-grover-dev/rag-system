import { jsonOk } from "@/lib/api/respond";

export const runtime = "nodejs";

export async function POST(): Promise<Response> {
  return jsonOk({ status: "ok" });
}
