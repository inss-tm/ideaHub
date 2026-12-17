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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const redis_cache_service_1 = require("../cache/redis-cache.service");
const prisma_service_1 = require("../prisma/prisma.service");
let HealthController = class HealthController {
    prisma;
    cache;
    constructor(prisma, cache) {
        this.prisma = prisma;
        this.cache = cache;
    }
    async check() {
        const dbStart = Date.now();
        let dbOk = false;
        try {
            await this.prisma.$queryRaw `SELECT 1`;
            dbOk = true;
        }
        catch {
            dbOk = false;
        }
        const dbLatencyMs = Date.now() - dbStart;
        const redis = await this.cache.ping();
        const payload = {
            status: dbOk && redis.ok ? 'ok' : dbOk ? 'degraded' : 'error',
            timestamp: new Date().toISOString(),
            uptimeSeconds: Math.floor(process.uptime()),
            checks: {
                database: { status: dbOk ? 'up' : 'down', latencyMs: dbLatencyMs },
                redis: { status: redis.ok ? 'up' : 'down', latencyMs: redis.latencyMs },
            },
        };
        if (!dbOk) {
            throw new common_1.ServiceUnavailableException(payload);
        }
        return payload;
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "check", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health'),
    (0, throttler_1.SkipThrottle)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_cache_service_1.RedisCacheService])
], HealthController);
//# sourceMappingURL=health.controller.js.map