import { RedisCacheService } from '../cache/redis-cache.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class HealthController {
    private readonly prisma;
    private readonly cache;
    constructor(prisma: PrismaService, cache: RedisCacheService);
    check(): Promise<{
        status: string;
        timestamp: string;
        uptimeSeconds: number;
        checks: {
            database: {
                status: string;
                latencyMs: number;
            };
            redis: {
                status: string;
                latencyMs: number;
            };
        };
    }>;
}
