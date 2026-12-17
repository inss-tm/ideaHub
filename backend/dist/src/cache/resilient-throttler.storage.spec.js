"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const resilient_throttler_storage_1 = require("./resilient-throttler.storage");
(0, node_test_1.describe)('ResilientThrottlerStorage', () => {
    (0, node_test_1.it)('connects a lazy Redis client and uses Redis storage when ready', async () => {
        let connectCalls = 0;
        const mockClient = {
            status: 'wait',
            connect: async () => {
                connectCalls += 1;
                mockClient.status = 'ready';
            },
            quit: async () => 'OK',
        };
        let redisIncrements = 0;
        const mockRedisStorage = {
            increment: async () => {
                redisIncrements += 1;
                return {
                    totalHits: 1,
                    timeToExpire: 60,
                    isBlocked: false,
                    timeToBlockExpire: 0,
                };
            },
        };
        const storage = new resilient_throttler_storage_1.ResilientThrottlerStorage(mockClient, mockRedisStorage);
        const result = await storage.increment('key-1', 60_000, 10, 0, 'default');
        assert.equal(connectCalls, 1);
        assert.equal(redisIncrements, 1);
        assert.equal(result.totalHits, 1);
        await storage.onModuleDestroy();
    });
    (0, node_test_1.it)('falls back to in-memory storage when Redis cannot connect', async () => {
        const mockClient = {
            status: 'wait',
            connect: async () => {
                throw new Error('connect ECONNREFUSED');
            },
            quit: async () => 'OK',
        };
        let redisIncrements = 0;
        const mockRedisStorage = {
            increment: async () => {
                redisIncrements += 1;
                throw new Error("Stream isn't writeable and enableOfflineQueue options is false");
            },
        };
        const storage = new resilient_throttler_storage_1.ResilientThrottlerStorage(mockClient, mockRedisStorage);
        const first = await storage.increment('key-2', 60_000, 2, 0, 'default');
        const second = await storage.increment('key-2', 60_000, 2, 0, 'default');
        assert.equal(redisIncrements, 0);
        assert.equal(first.totalHits, 1);
        assert.equal(second.totalHits, 2);
        await storage.onModuleDestroy();
    });
    (0, node_test_1.it)('falls back to in-memory storage if Redis throws offline-queue error mid-request', async () => {
        const mockClient = {
            status: 'ready',
            connect: async () => undefined,
            quit: async () => 'OK',
        };
        const mockRedisStorage = {
            increment: async () => {
                throw new Error("Stream isn't writeable and enableOfflineQueue options is false");
            },
        };
        const storage = new resilient_throttler_storage_1.ResilientThrottlerStorage(mockClient, mockRedisStorage);
        const result = await storage.increment('key-3', 60_000, 10, 0, 'default');
        assert.equal(result.totalHits, 1);
        assert.equal(result.isBlocked, false);
        await storage.onModuleDestroy();
    });
});
//# sourceMappingURL=resilient-throttler.storage.spec.js.map