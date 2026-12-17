import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import {
  createRedisClient,
  RedisConnectionHelper,
  resolveRedisUrl,
} from './redis-options';

interface MemoryEntry {
  raw: string;
  expiresAt: number;
}

const MAX_MEMORY_ENTRIES = 500;

@Injectable()
export class RedisCacheService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisCacheService.name);
  private readonly client: Redis;
  private readonly connection: RedisConnectionHelper;
  private readonly memoryFallback = new Map<string, MemoryEntry>();

  constructor(configService: ConfigService) {
    const redisUrl = resolveRedisUrl(configService.get<string>('REDIS_URL'));

    this.client = createRedisClient(redisUrl);
    this.connection = new RedisConnectionHelper(this.client);

    this.client.on('error', (err) => {
      this.logger.warn(`Redis connection issue: ${err.message}`);
    });
  }

  private getMemory<T>(key: string): T | null {
    const entry = this.memoryFallback.get(key);
    if (!entry) return null;
    if (Date.now() >= entry.expiresAt) {
      this.memoryFallback.delete(key);
      return null;
    }
    return JSON.parse(entry.raw) as T;
  }

  private setMemory(key: string, raw: string, ttlSeconds: number): void {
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

  private async ensureConnected(bypassCooldown = false): Promise<boolean> {
    return this.connection.ensureConnected(bypassCooldown);
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      if (!(await this.ensureConnected())) {
        return this.getMemory<T>(key);
      }
      const raw = await this.client.get(key);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch (err) {
      this.logger.warn(`Cache GET failed for ${key}: ${(err as Error).message}`);
      return this.getMemory<T>(key);
    }
  }

  async set(key: string, value: unknown, ttlSeconds = 60): Promise<void> {
    const raw = JSON.stringify(value);
    this.setMemory(key, raw, ttlSeconds);
    try {
      if (!(await this.ensureConnected())) return;
      await this.client.set(key, raw, 'EX', ttlSeconds);
    } catch (err) {
      this.logger.warn(`Cache SET failed for ${key}: ${(err as Error).message}`);
    }
  }

  async del(key: string): Promise<void> {
    this.memoryFallback.delete(key);
    try {
      if (!(await this.ensureConnected())) return;
      await this.client.del(key);
    } catch (err) {
      this.logger.warn(`Cache DEL failed for ${key}: ${(err as Error).message}`);
    }
  }

  async delByPrefix(prefix: string): Promise<void> {
    for (const key of this.memoryFallback.keys()) {
      if (key.startsWith(prefix)) {
        this.memoryFallback.delete(key);
      }
    }
    try {
      if (!(await this.ensureConnected())) return;
      let cursor = '0';
      do {
        const [nextCursor, keys] = await this.client.scan(
          cursor,
          'MATCH',
          `${prefix}*`,
          'COUNT',
          100,
        );
        cursor = nextCursor;
        if (keys.length > 0) {
          await this.client.del(...keys);
        }
      } while (cursor !== '0');
    } catch (err) {
      this.logger.warn(
        `Cache DEL prefix failed for ${prefix}: ${(err as Error).message}`,
      );
    }
  }

  async invalidateIdeaCaches(ideaId?: string): Promise<void> {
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

  async ping(): Promise<{ ok: boolean; latencyMs: number }> {
    const start = Date.now();
    try {
      if (!(await this.ensureConnected(true))) {
        return { ok: false, latencyMs: Date.now() - start };
      }
      const res = await this.client.ping();
      return { ok: res === 'PONG', latencyMs: Date.now() - start };
    } catch {
      return { ok: false, latencyMs: Date.now() - start };
    }
  }

  async onModuleDestroy() {
    await this.client.quit().catch(() => undefined);
  }
}
