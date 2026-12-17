import { OnApplicationShutdown, OnModuleDestroy } from '@nestjs/common';
import { ThrottlerStorage } from '@nestjs/throttler';
import Redis from 'ioredis';
export declare class ResilientThrottlerStorage implements ThrottlerStorage, OnModuleDestroy, OnApplicationShutdown {
    private readonly client;
    private readonly logger;
    private readonly connection;
    private readonly redisStorage;
    private readonly fallbackStorage;
    constructor(client: Redis, redisStorage?: ThrottlerStorage);
    increment(key: string, ttl: number, limit: number, blockDuration: number, throttlerName: string): Promise<import("@nestjs/throttler/dist/throttler-storage-record.interface").ThrottlerStorageRecord>;
    onModuleDestroy(): Promise<void>;
    onApplicationShutdown(): void;
}
