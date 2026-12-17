import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import {
  cachedFetch,
  clearAllFrontendCache,
  getCached,
  invalidateCacheByPrefix,
  setCached,
} from "./cache.ts";

describe("frontend cache", () => {
  beforeEach(() => {
    clearAllFrontendCache();
  });

  it("stores, retrieves, and invalidates entries by prefix", () => {
    setCached("ideas:feed:1", { items: [1, 2] }, 10_000);
    setCached("ideas:detail:abc", { id: "abc" }, 10_000);
    setCached("users:me", { id: "u1" }, 10_000);

    const feed = getCached<{ items: number[] }>("ideas:feed:1");
    assert.ok(feed);
    assert.equal(feed.isFresh, true);
    assert.deepEqual(feed.data.items, [1, 2]);

    invalidateCacheByPrefix("ideas:");
    assert.equal(getCached("ideas:feed:1"), null);
    assert.equal(getCached("ideas:detail:abc"), null);
    assert.ok(getCached("users:me"));
  });

  it("deduplicates concurrent in-flight requests", async () => {
    let calls = 0;
    const fetcher = async () => {
      calls += 1;
      await new Promise((r) => setTimeout(r, 15));
      return { value: 42 };
    };

    const [a, b] = await Promise.all([
      cachedFetch("dedupe:key", fetcher),
      cachedFetch("dedupe:key", fetcher),
    ]);

    assert.equal(calls, 1);
    assert.deepEqual(a, { value: 42 });
    assert.deepEqual(b, { value: 42 });
  });

  it("serves stale data immediately while revalidating in the background", async () => {
    setCached("swr:key", { version: 1 }, 1);
    await new Promise((r) => setTimeout(r, 10));

    let calls = 0;
    const result = await cachedFetch(
      "swr:key",
      async () => {
        calls += 1;
        await new Promise((r) => setTimeout(r, 15));
        return { version: 2 };
      },
      { ttlMs: 1, swrMs: 5_000 },
    );

    assert.deepEqual(result, { version: 1 });
    assert.equal(calls, 1);

    await new Promise((r) => setTimeout(r, 30));
    const refreshed = getCached<{ version: number }>("swr:key");
    assert.ok(refreshed);
    assert.deepEqual(refreshed.data, { version: 2 });
  });
});
