import { Logger, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';
import { RedisCacheModule } from './cache/redis-cache.module';
import { createRedisClient, resolveRedisUrl } from './cache/redis-options';
import { ResilientThrottlerStorage } from './cache/resilient-throttler.storage';
import { HealthModule } from './health/health.module';
import { IdeasModule } from './ideas/ideas.module';
import { IntelligenceModule } from './int/intelligence.module';
import { NotificationsModule } from './notifications/notifications.module';
import { PrismaModule } from './prisma/prisma.module';
import { RealtimeModule } from './realtime/realtime.module';
import { StorageModule } from './storage/storage.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const logger = new Logger('ThrottlerRedis');
        const redisUrl = resolveRedisUrl(
          configService.get<string>('REDIS_URL'),
        );
        const redisClient = createRedisClient(redisUrl);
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
          storage: new ResilientThrottlerStorage(redisClient),
        };
      },
    }),
    RedisCacheModule,
    StorageModule,
    PrismaModule,
    RealtimeModule,
    HealthModule,
    NotificationsModule,
    AuthModule,
    UsersModule,
    IdeasModule,
    IntelligenceModule,
    AdminModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
