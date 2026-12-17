import Redis, { RedisOptions } from 'ioredis';

export const DEFAULT_REDIS_URL = 'redis://localhost:6379';
export const REDIS_RETRY_COOLDOWN_MS = 10_000;

export function resolveRedisUrl(configUrl?: string): string {
  const url = configUrl?.trim() || process.env.REDIS_URL?.trim();
  return url || DEFAULT_REDIS_URL;
}

export function buildRedisOptions(redisUrl: string): RedisOptions {
  const isTls = redisUrl.startsWith('rediss://');

  return {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,
    ...(isTls ? { tls: {} } : {}),
  };
}

export function createRedisClient(redisUrl: string): Redis {
  return new Redis(redisUrl, buildRedisOptions(redisUrl));
}

/**
 * Manages lazy Redis connections with a retry cooldown so callers can fall back
 * immediately instead of queueing commands when Redis is unavailable.
 */
export class RedisConnectionHelper {
  private lastFailedConnectAt = 0;

  constructor(private readonly client: Redis) {}

  async ensureConnected(bypassCooldown = false): Promise<boolean> {
    if (this.client.status === 'ready') return true;
    if (
      this.client.status === 'connecting' ||
      this.client.status === 'connect' ||
      this.client.status === 'reconnecting'
    ) {
      return false;
    }
    if (
      !bypassCooldown &&
      this.lastFailedConnectAt > 0 &&
      Date.now() - this.lastFailedConnectAt < REDIS_RETRY_COOLDOWN_MS
    ) {
      return false;
    }
    try {
      await this.client.connect();
      this.lastFailedConnectAt = 0;
      return true;
    } catch {
      this.lastFailedConnectAt = Date.now();
      return false;
    }
  }
}
