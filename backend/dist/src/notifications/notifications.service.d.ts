import { Observable } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';
export interface EnqueueNotificationInput {
    userId: string;
    type: string;
    title: string;
    message: string;
    ideaId?: string;
}
export declare class NotificationsService {
    private readonly prisma;
    private readonly realtime;
    private readonly logger;
    private readonly events$;
    private isProcessing;
    constructor(prisma: PrismaService, realtime: RealtimeGateway);
    enqueue(input: EnqueueNotificationInput): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        status: import(".prisma/client").$Enums.JobStatus;
        ideaId: string | null;
        userId: string;
        type: string;
        message: string;
        attempts: number;
        processedAt: Date | null;
    }>;
    processQueuedJobs(): Promise<void>;
    streamForUser(userId: string): Observable<MessageEvent>;
    listForUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        ideaId: string | null;
        userId: string;
        type: string;
        message: string;
        isRead: boolean;
    }[]>;
    markAsRead(userId: string, id: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    markAllAsRead(userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
