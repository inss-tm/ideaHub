import Redis, { RedisOptions } from 'ioredis';
export declare const DEFAULT_REDIS_URL = "redis://localhost:6379";
export declare const REDIS_RETRY_COOLDOWN_MS = 10000;
export declare function resolveRedisUrl(configUrl?: string): string;
export declare function buildRedisOptions(redisUrl: string): RedisOptions;
export declare function createRedisClient(redisUrl: string): Redis;
export declare class RedisConnectionHelper {
    private readonly client;
    private lastFailedConnectAt;
    constructor(client: Redis);
    ensureConnected(bypassCooldown?: boolean): Promise<boolean>;
}
