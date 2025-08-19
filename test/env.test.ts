import { describe, expect, it } from "vitest";
import { loadEnv } from "@/lib/config/env";

describe("env loader", () => {
  it("loads valid env", () => {
    const got = loadEnv({ NODE_ENV: "test", OPENAI_API_KEY: "x", QDRANT_URL: "https://q", QDRANT_API_KEY: "y" });
    expect(got.NODE_ENV).toBe("test");
    expect(got.OPENAI_API_KEY).toBe("x");
  });

  it("throws on invalid NODE_ENV", () => {
    expect(() => loadEnv({ NODE_ENV: "nope" as any })).toThrowError();
  });
});
