"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var RedisCacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisCacheService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const redis_options_1 = require("./redis-options");
const MAX_MEMORY_ENTRIES = 500;
let RedisCacheService = RedisCacheService_1 = class RedisCacheService {
    logger = new common_1.Logger(RedisCacheService_1.name);
    client;
    connection;
    memoryFallback = new Map();
    constructor(configService) {
        const redisUrl = (0, redis_options_1.resolveRedisUrl)(configService.get('REDIS_URL'));
        this.client = (0, redis_options_1.createRedisClient)(redisUrl);
        this.connection = new redis_options_1.RedisConnectionHelper(this.client);
        this.client.on('error', (err) => {
            this.logger.warn(`Redis connection issue: ${err.message}`);
        });
    }
    getMemory(key) {
        const entry = this.memoryFallback.get(key);
        if (!entry)
            return null;
        if (Date.now() >= entry.expiresAt) {
            this.memoryFallback.delete(key);
            return null;
        }
        return JSON.parse(entry.raw);
    }
    setMemory(key, raw, ttlSeconds) {
        if (this.memoryFallback.size >= MAX_MEMORY_ENTRIES && !this.memoryFallback.has(key)) {
            const oldestKey = this.memoryFallback.keys().next().value;
            if (oldestKey !== undefined) {
                this.memoryFallback.delete(oldestKey);
            }
        }
        this.memoryFallback.set(key, {
            raw,
            expiresAt: Date.now() + ttlSeconds * 1000,
        });
    }
    async ensureConnected(bypassCooldown = false) {
        return this.connection.ensureConnected(bypassCooldown);
    }
    async get(key) {
        try {
            if (!(await this.ensureConnected())) {
                return this.getMemory(key);
            }
            const raw = await this.client.get(key);
            if (!raw)
                return null;
            return JSON.parse(raw);
        }
        catch (err) {
            this.logger.warn(`Cache GET failed for ${key}: ${err.message}`);
            return this.getMemory(key);
        }
    }
    async set(key, value, ttlSeconds = 60) {
        const raw = JSON.stringify(value);
        this.setMemory(key, raw, ttlSeconds);
        try {
            if (!(await this.ensureConnected()))
                return;
            await this.client.set(key, raw, 'EX', ttlSeconds);
        }
        catch (err) {
            this.logger.warn(`Cache SET failed for ${key}: ${err.message}`);
        }
    }
    async del(key) {
        this.memoryFallback.delete(key);
        try {
            if (!(await this.ensureConnected()))
                return;
            await this.client.del(key);
        }
        catch (err) {
            this.logger.warn(`Cache DEL failed for ${key}: ${err.message}`);
        }
    }
    async delByPrefix(prefix) {
        for (const key of this.memoryFallback.keys()) {
            if (key.startsWith(prefix)) {
                this.memoryFallback.delete(key);
            }
        }
        try {
            if (!(await this.ensureConnected()))
                return;
            let cursor = '0';
            do {
                const [nextCursor, keys] = await this.client.scan(cursor, 'MATCH', `${prefix}*`, 'COUNT', 100);
                cursor = nextCursor;
                if (keys.length > 0) {
                    await this.client.del(...keys);
                }
            } while (cursor !== '0');
        }
        catch (err) {
            this.logger.warn(`Cache DEL prefix failed for ${prefix}: ${err.message}`);
        }
    }
    async invalidateIdeaCaches(ideaId) {
        await Promise.all([
            this.delByPrefix('ideas:feed:'),
            this.delByPrefix('ideas:mine:'),
            ideaId ? this.del(`ideas:detail:${ideaId}`) : this.delByPrefix('ideas:detail:'),
            this.del('admin:stats'),
            this.delByPrefix('admin:ideas:'),
            this.del('admin:comments'),
            this.del('admin:audit-logs'),
        ]);
    }
    async ping() {
        const start = Date.now();
        try {
            if (!(await this.ensureConnected(true))) {
                return { ok: false, latencyMs: Date.now() - start };
            }
            const res = await this.client.ping();
            return { ok: res === 'PONG', latencyMs: Date.now() - start };
        }
        catch {
            return { ok: false, latencyMs: Date.now() - start };
        }
    }
    async onModuleDestroy() {
        await this.client.quit().catch(() => undefined);
    }
};
exports.RedisCacheService = RedisCacheService;
exports.RedisCacheService = RedisCacheService = RedisCacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RedisCacheService);
//# sourceMappingURL=redis-cache.service.js.map