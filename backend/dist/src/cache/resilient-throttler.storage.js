"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResilientThrottlerStorage = void 0;
const throttler_storage_redis_1 = require("@nest-lab/throttler-storage-redis");
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const redis_options_1 = require("./redis-options");
class ResilientThrottlerStorage {
    client;
    logger = new common_1.Logger(ResilientThrottlerStorage.name);
    connection;
    redisStorage;
    fallbackStorage = new throttler_1.ThrottlerStorageService();
    constructor(client, redisStorage) {
        this.client = client;
        this.connection = new redis_options_1.RedisConnectionHelper(client);
        this.redisStorage = redisStorage ?? new throttler_storage_redis_1.ThrottlerStorageRedisService(client);
        void this.connection.ensureConnected();
    }
    async increment(key, ttl, limit, blockDuration, throttlerName) {
        if (!(await this.connection.ensureConnected())) {
            return this.fallbackStorage.increment(key, ttl, limit, blockDuration, throttlerName);
        }
        try {
            return await this.redisStorage.increment(key, ttl, limit, blockDuration, throttlerName);
        }
        catch (err) {
            this.logger.warn(`Redis throttler failed, falling back to memory: ${err.message}`);
            return this.fallbackStorage.increment(key, ttl, limit, blockDuration, throttlerName);
        }
    }
    async onModuleDestroy() {
        this.fallbackStorage.onApplicationShutdown();
        await this.client.quit().catch(() => undefined);
    }
    onApplicationShutdown() {
        this.fallbackStorage.onApplicationShutdown();
    }
}
exports.ResilientThrottlerStorage = ResilientThrottlerStorage;
//# sourceMappingURL=resilient-throttler.storage.js.map