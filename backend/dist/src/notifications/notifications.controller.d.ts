import { Observable } from 'rxjs';
import { SafeUser } from '../common/decorators/current-user.decorator';
import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    list(user: SafeUser): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        ideaId: string | null;
        userId: string;
        type: string;
        message: string;
        isRead: boolean;
    }[]>;
    stream(user: SafeUser): Observable<MessageEvent>;
    markRead(user: SafeUser, id: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    markAllRead(user: SafeUser): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
