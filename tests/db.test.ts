import { afterEach, describe, expect, it, vi } from "vitest";
import { rpc } from "@/server/db";

describe("データベース呼び出し", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("何も返さない関数（中身が空の返事）でも落ちない", async () => {
    process.env.SUPABASE_URL = "http://db.test";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "sb_secret_x";
    vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 204 })));
    await expect(rpc("mq_set_menus", {})).resolves.toBeNull();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 200 })));
    await expect(rpc("mq_add_clears", {})).resolves.toBeNull();
    vi.stubGlobal("fetch", vi.fn(async () => new Response('{"a":1}', { status: 200 })));
    await expect(rpc("mq_received", {})).resolves.toEqual({ a: 1 });
  });
});
