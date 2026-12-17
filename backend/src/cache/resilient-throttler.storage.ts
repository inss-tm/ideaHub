import { ThrottlerStorageRedisService } from '@nest-lab/throttler-storage-redis';
import { Logger, OnApplicationShutdown, OnModuleDestroy } from '@nestjs/common';
import { ThrottlerStorage, ThrottlerStorageService } from '@nestjs/throttler';
import Redis from 'ioredis';
import { RedisConnectionHelper } from './redis-options';

/**
 * Throttler storage backed by Redis with an automatic in-memory fallback when
 * the Redis client is not yet connected or unavailable.
 */
export class ResilientThrottlerStorage
  implements ThrottlerStorage, OnModuleDestroy, OnApplicationShutdown
{
  private readonly logger = new Logger(ResilientThrottlerStorage.name);
  private readonly connection: RedisConnectionHelper;
  private readonly redisStorage: ThrottlerStorage;
  private readonly fallbackStorage = new ThrottlerStorageService();

  constructor(
    private readonly client: Redis,
    redisStorage?: ThrottlerStorage,
  ) {
    this.connection = new RedisConnectionHelper(client);
    this.redisStorage = redisStorage ?? new ThrottlerStorageRedisService(client);
    void this.connection.ensureConnected();
  }

  async increment(
    key: string,
    ttl: number,
    limit: number,
    blockDuration: number,
    throttlerName: string,
  ) {
    if (!(await this.connection.ensureConnected())) {
      return this.fallbackStorage.increment(
        key,
        ttl,
        limit,
        blockDuration,
        throttlerName,
      );
    }

    try {
      return await this.redisStorage.increment(
        key,
        ttl,
        limit,
        blockDuration,
        throttlerName,
      );
    } catch (err) {
      this.logger.warn(
        `Redis throttler failed, falling back to memory: ${(err as Error).message}`,
      );
      return this.fallbackStorage.increment(
        key,
        ttl,
        limit,
        blockDuration,
        throttlerName,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    this.fallbackStorage.onApplicationShutdown();
    await this.client.quit().catch(() => undefined);
  }

  onApplicationShutdown(): void {
    this.fallbackStorage.onApplicationShutdown();
  }
}
