"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const schedule_1 = require("@nestjs/schedule");
const throttler_1 = require("@nestjs/throttler");
const admin_module_1 = require("./admin/admin.module");
const auth_module_1 = require("./auth/auth.module");
const redis_cache_module_1 = require("./cache/redis-cache.module");
const redis_options_1 = require("./cache/redis-options");
const resilient_throttler_storage_1 = require("./cache/resilient-throttler.storage");
const health_module_1 = require("./health/health.module");
const ideas_module_1 = require("./ideas/ideas.module");
const intelligence_module_1 = require("./int/intelligence.module");
const notifications_module_1 = require("./notifications/notifications.module");
const prisma_module_1 = require("./prisma/prisma.module");
const realtime_module_1 = require("./realtime/realtime.module");
const storage_module_1 = require("./storage/storage.module");
const users_module_1 = require("./users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            schedule_1.ScheduleModule.forRoot(),
            throttler_1.ThrottlerModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const logger = new common_1.Logger('ThrottlerRedis');
                    const redisUrl = (0, redis_options_1.resolveRedisUrl)(configService.get('REDIS_URL'));
                    const redisClient = (0, redis_options_1.createRedisClient)(redisUrl);
                    redisClient.on('error', (err) => {
                        logger.warn(`Redis throttler warning: ${err.message}`);
                    });
                    return {
                        throttlers: [
                            {
                                ttl: 60000,
                                limit: 120,
                            },
                        ],
                        storage: new resilient_throttler_storage_1.ResilientThrottlerStorage(redisClient),
                    };
                },
            }),
            redis_cache_module_1.RedisCacheModule,
            storage_module_1.StorageModule,
            prisma_module_1.PrismaModule,
            realtime_module_1.RealtimeModule,
            health_module_1.HealthModule,
            notifications_module_1.NotificationsModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            ideas_module_1.IdeasModule,
            intelligence_module_1.IntelligenceModule,
            admin_module_1.AdminModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map