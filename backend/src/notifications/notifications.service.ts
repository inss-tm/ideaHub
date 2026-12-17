import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { JobStatus, Notification } from '@prisma/client';
import { Observable, Subject, filter, map } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';

export interface EnqueueNotificationInput {
  userId: string;
  type: string;
  title: string;
  message: string;
  ideaId?: string;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly events$ = new Subject<{
    userId: string;
    notification: Notification;
  }>();
  private isProcessing = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly realtime: RealtimeGateway,
  ) {}

  async enqueue(input: EnqueueNotificationInput) {
    return this.prisma.notificationJob.create({
      data: {
        userId: input.userId,
        type: input.type,
        title: input.title,
        message: input.message,
        ideaId: input.ideaId ?? null,
        status: JobStatus.QUEUED,
      },
    });
  }

  @Cron(CronExpression.EVERY_5_SECONDS)
  async processQueuedJobs() {
    if (this.isProcessing) return;
    this.isProcessing = true;

    try {
      const jobs = await this.prisma.notificationJob.findMany({
        where: { status: JobStatus.QUEUED },
        orderBy: { createdAt: 'asc' },
        take: 25,
      });

      for (const job of jobs) {
        try {
          const notification = await this.prisma.notification.create({
            data: {
              userId: job.userId,
              type: job.type,
              title: job.title,
              message: job.message,
              ideaId: job.ideaId,
            },
          });

          await this.prisma.notificationJob.update({
            where: { id: job.id },
            data: {
              status: JobStatus.PROCESSED,
              attempts: { increment: 1 },
              processedAt: new Date(),
            },
          });

          this.events$.next({ userId: job.userId, notification });
          this.realtime.emitNotification(job.userId, notification);
        } catch (err) {
          this.logger.error(`Failed notification job ${job.id}`, err);
          await this.prisma.notificationJob.update({
            where: { id: job.id },
            data: {
              status: JobStatus.FAILED,
              attempts: { increment: 1 },
            },
          });
        }
      }
    } finally {
      this.isProcessing = false;
    }
  }

  streamForUser(userId: string): Observable<MessageEvent> {
    return this.events$.asObservable().pipe(
      filter((event) => event.userId === userId),
      map(
        (event) =>
          ({
            data: event.notification,
          }) as MessageEvent,
      ),
    );
  }

  async listForUser(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 30,
    });
  }

  async markAsRead(userId: string, id: string) {
    return this.prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }

  async markAllAsRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }
}
