import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { RedisCacheService } from '../cache/redis-cache.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller('health')
@SkipThrottle()
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheService,
  ) {}

  @Get()
  async check() {
    const dbStart = Date.now();
    let dbOk = false;
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      dbOk = true;
    } catch {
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
      throw new ServiceUnavailableException(payload);
    }

    return payload;
  }
}
