const STORAGE_PREFIX = "ideahub_cache_v1:";
const MAX_MEMORY_CACHE_ENTRIES = 200;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttlMs: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<unknown>>();

export function getCached<T>(
  key: string,
): { data: T; isFresh: boolean; age: number; ttlMs: number } | null {
  let entry = memoryCache.get(key) as CacheEntry<T> | undefined;

  if (!entry && typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (raw) {
        entry = JSON.parse(raw) as CacheEntry<T>;
        memoryCache.set(key, entry);
      }
    } catch {
      // Ignore storage errors
    }
  }

  if (!entry) return null;

  const age = Date.now() - entry.timestamp;
  return {
    data: entry.data,
    isFresh: age < entry.ttlMs,
    age,
    ttlMs: entry.ttlMs,
  };
}

export function setCached<T>(
  key: string,
  data: T,
  ttlMs = 30_000,
): void {
  if (memoryCache.size >= MAX_MEMORY_CACHE_ENTRIES && !memoryCache.has(key)) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey !== undefined) {
      memoryCache.delete(oldestKey);
    }
  }
  const entry: CacheEntry<T> = {
    data,
    timestamp: Date.now(),
    ttlMs,
  };
  memoryCache.set(key, entry);

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        `${STORAGE_PREFIX}${key}`,
        JSON.stringify(entry),
      );
    } catch {
      // Ignore quota errors
    }
  }
}

export function invalidateCache(key: string): void {
  memoryCache.delete(key);
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    } catch {
      // Ignore
    }
  }
}

export function invalidateCacheByPrefix(prefix: string): void {
  for (const key of Array.from(memoryCache.keys())) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const fullPrefix = `${STORAGE_PREFIX}${prefix}`;
      for (let i = window.sessionStorage.length - 1; i >= 0; i--) {
        const storageKey = window.sessionStorage.key(i);
        if (storageKey && storageKey.startsWith(fullPrefix)) {
          window.sessionStorage.removeItem(storageKey);
        }
      }
    } catch {
      // Ignore
    }
  }
}

export function clearAllFrontendCache(): void {
  memoryCache.clear();
  inFlightRequests.clear();
  if (typeof window !== "undefined") {
    try {
      for (let i = window.sessionStorage.length - 1; i >= 0; i--) {
        const storageKey = window.sessionStorage.key(i);
        if (storageKey && storageKey.startsWith(STORAGE_PREFIX)) {
          window.sessionStorage.removeItem(storageKey);
        }
      }
    } catch {
      // Ignore
    }
  }
}

export async function cachedFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: { ttlMs?: number; swrMs?: number; force?: boolean } = {},
): Promise<T> {
  const ttlMs = options.ttlMs ?? 30_000;
  const swrMs = options.swrMs ?? ttlMs * 3;

  const startFetch = (): Promise<T> => {
    const existing = inFlightRequests.get(key) as Promise<T> | undefined;
    if (existing) {
      return existing;
    }

    const promise = fetcher()
      .then((data) => {
        setCached(key, data, ttlMs);
        return data;
      })
      .finally(() => {
        inFlightRequests.delete(key);
      });

    inFlightRequests.set(key, promise);
    return promise;
  };

  if (!options.force) {
    const hit = getCached<T>(key);
    if (hit?.isFresh) {
      return hit.data;
    }
    if (hit && swrMs > 0 && hit.age < hit.ttlMs + swrMs) {
      void startFetch().catch(() => undefined);
      return hit.data;
    }
  }

  return startFetch();
}
