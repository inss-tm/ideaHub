"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisConnectionHelper = exports.REDIS_RETRY_COOLDOWN_MS = exports.DEFAULT_REDIS_URL = void 0;
exports.resolveRedisUrl = resolveRedisUrl;
exports.buildRedisOptions = buildRedisOptions;
exports.createRedisClient = createRedisClient;
const ioredis_1 = require("ioredis");
exports.DEFAULT_REDIS_URL = 'redis://localhost:6379';
exports.REDIS_RETRY_COOLDOWN_MS = 10_000;
function resolveRedisUrl(configUrl) {
    const url = configUrl?.trim() || process.env.REDIS_URL?.trim();
    return url || exports.DEFAULT_REDIS_URL;
}
function buildRedisOptions(redisUrl) {
    const isTls = redisUrl.startsWith('rediss://');
    return {
        lazyConnect: true,
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false,
        ...(isTls ? { tls: {} } : {}),
    };
}
function createRedisClient(redisUrl) {
    return new ioredis_1.default(redisUrl, buildRedisOptions(redisUrl));
}
class RedisConnectionHelper {
    client;
    lastFailedConnectAt = 0;
    constructor(client) {
        this.client = client;
    }
    async ensureConnected(bypassCooldown = false) {
        if (this.client.status === 'ready')
            return true;
        if (this.client.status === 'connecting' ||
            this.client.status === 'connect' ||
            this.client.status === 'reconnecting') {
            return false;
        }
        if (!bypassCooldown &&
            this.lastFailedConnectAt > 0 &&
            Date.now() - this.lastFailedConnectAt < exports.REDIS_RETRY_COOLDOWN_MS) {
            return false;
        }
        try {
            await this.client.connect();
            this.lastFailedConnectAt = 0;
            return true;
        }
        catch {
            this.lastFailedConnectAt = Date.now();
            return false;
        }
    }
}
exports.RedisConnectionHelper = RedisConnectionHelper;
//# sourceMappingURL=redis-options.js.map