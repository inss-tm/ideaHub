"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const client_1 = require("@prisma/client");
const rxjs_1 = require("rxjs");
const prisma_service_1 = require("../prisma/prisma.service");
const realtime_gateway_1 = require("../realtime/realtime.gateway");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    realtime;
    logger = new common_1.Logger(NotificationsService_1.name);
    events$ = new rxjs_1.Subject();
    isProcessing = false;
    constructor(prisma, realtime) {
        this.prisma = prisma;
        this.realtime = realtime;
    }
    async enqueue(input) {
        return this.prisma.notificationJob.create({
            data: {
                userId: input.userId,
                type: input.type,
                title: input.title,
                message: input.message,
                ideaId: input.ideaId ?? null,
                status: client_1.JobStatus.QUEUED,
            },
        });
    }
    async processQueuedJobs() {
        if (this.isProcessing)
            return;
        this.isProcessing = true;
        try {
            const jobs = await this.prisma.notificationJob.findMany({
                where: { status: client_1.JobStatus.QUEUED },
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
                            status: client_1.JobStatus.PROCESSED,
                            attempts: { increment: 1 },
                            processedAt: new Date(),
                        },
                    });
                    this.events$.next({ userId: job.userId, notification });
                    this.realtime.emitNotification(job.userId, notification);
                }
                catch (err) {
                    this.logger.error(`Failed notification job ${job.id}`, err);
                    await this.prisma.notificationJob.update({
                        where: { id: job.id },
                        data: {
                            status: client_1.JobStatus.FAILED,
                            attempts: { increment: 1 },
                        },
                    });
                }
            }
        }
        finally {
            this.isProcessing = false;
        }
    }
    streamForUser(userId) {
        return this.events$.asObservable().pipe((0, rxjs_1.filter)((event) => event.userId === userId), (0, rxjs_1.map)((event) => ({
            data: event.notification,
        })));
    }
    async listForUser(userId) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 30,
        });
    }
    async markAsRead(userId, id) {
        return this.prisma.notification.updateMany({
            where: { id, userId },
            data: { isRead: true },
        });
    }
    async markAllAsRead(userId) {
        return this.prisma.notification.updateMany({
            where: { userId, isRead: false },
            data: { isRead: true },
        });
    }
};
exports.NotificationsService = NotificationsService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_5_SECONDS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NotificationsService.prototype, "processQueuedJobs", null);
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        realtime_gateway_1.RealtimeGateway])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map