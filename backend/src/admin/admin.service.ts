import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { IdeaStatus, UserRole } from '@prisma/client';
import { RedisCacheService } from '../cache/redis-cache.service';
import { SafeUser } from '../common/decorators/current-user.decorator';
import { EmbeddingsService } from '../int/embeddings/embeddings.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';

const PUBLIC_USER_SELECT = {
  id: true,
  name: true,
  username: true,
  role: true,
  bio: true,
  avatarUrl: true,
};

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    private readonly cache: RedisCacheService,
    private readonly realtime: RealtimeGateway,
    private readonly embeddings: EmbeddingsService,
  ) {}

  private async logAction(
    actorId: string,
    action: string,
    targetType: string,
    targetId: string,
    details?: string,
  ) {
    return this.prisma.auditLog.create({
      data: {
        actorId,
        action,
        targetType,
        targetId,
        details: details ?? null,
      },
    });
  }

  async getStats() {
    const cacheKey = 'admin:stats';
    const cached = await this.cache.get<Record<string, number>>(cacheKey);
    if (cached) return cached;

    const [pending, approved, rejected, archived, pinned, comments] =
      await Promise.all([
        this.prisma.idea.count({ where: { status: IdeaStatus.PENDING } }),
        this.prisma.idea.count({ where: { status: IdeaStatus.APPROVED } }),
        this.prisma.idea.count({ where: { status: IdeaStatus.REJECTED } }),
        this.prisma.idea.count({ where: { status: IdeaStatus.ARCHIVED } }),
        this.prisma.idea.count({
          where: { status: IdeaStatus.APPROVED, isPinned: true },
        }),
        this.prisma.comment.count(),
      ]);

    const stats = { pending, approved, rejected, archived, pinned, comments };
    await this.cache.set(cacheKey, stats, 30);
    return stats;
  }

  async listAllIdeas(status?: string) {
    const statusKey = status?.toUpperCase() || 'ALL';
    const cacheKey = `admin:ideas:${statusKey}`;
    const cached = await this.cache.get<unknown[]>(cacheKey);
    if (cached) return cached;

    const validStatus =
      statusKey !== 'ALL' ? (statusKey as IdeaStatus) : undefined;

    const ideas = await this.prisma.idea.findMany({
      where: validStatus ? { status: validStatus } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: PUBLIC_USER_SELECT },
        votes: { select: { userId: true } },
        _count: { select: { comments: true, votes: true } },
      },
    });

    const formatted = ideas.map((idea) => ({
      id: idea.id,
      title: idea.title,
      description: idea.description,
      category: idea.category,
      status: idea.status,
      isPinned: idea.isPinned,
      rejectionReason: idea.rejectionReason,
      authorId: idea.authorId,
      author: idea.author,
      voterIds: idea.votes.map((v) => v.userId),
      votesCount: idea._count.votes,
      commentsCount: idea._count.comments,
      createdAt: idea.createdAt.toISOString(),
      publishedAt: idea.publishedAt ? idea.publishedAt.toISOString() : null,
    }));

    await this.cache.set(cacheKey, formatted, 30);
    return formatted;
  }

  async listAllComments() {
    const cacheKey = 'admin:comments';
    const cached = await this.cache.get<unknown[]>(cacheKey);
    if (cached) return cached;

    const comments = await this.prisma.comment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: PUBLIC_USER_SELECT },
        idea: { select: { id: true, title: true } },
      },
    });

    const formatted = comments.map((c) => ({
      id: c.id,
      ideaId: c.ideaId,
      ideaTitle: c.idea.title,
      authorId: c.authorId,
      author: c.author,
      content: c.content,
      createdAt: c.createdAt.toISOString(),
    }));

    await this.cache.set(cacheKey, formatted, 30);
    return formatted;
  }

  async listAuditLogs() {
    const cacheKey = 'admin:audit-logs';
    const cached = await this.cache.get<unknown[]>(cacheKey);
    if (cached) return cached;

    const logs = await this.prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        actor: {
          select: { id: true, name: true, username: true, role: true },
        },
      },
    });

    const formatted = logs.map((l) => ({
      id: l.id,
      action: l.action,
      targetType: l.targetType,
      targetId: l.targetId,
      details: l.details,
      actor: l.actor,
      createdAt: l.createdAt.toISOString(),
    }));

    await this.cache.set(cacheKey, formatted, 30);
    return formatted;
  }

  async approveIdea(id: string, admin: SafeUser) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found.');

    const updated = await this.prisma.idea.update({
      where: { id },
      data: {
        status: IdeaStatus.APPROVED,
        rejectionReason: null,
        publishedAt: idea.publishedAt ?? new Date(),
      },
    });

    await this.logAction(
      admin.id,
      'APPROVE_IDEA',
      'Idea',
      id,
      `Approved "${idea.title}"`,
    );

    if (idea.authorId !== admin.id) {
      await this.notifications.enqueue({
        userId: idea.authorId,
        type: 'IDEA_APPROVED',
        title: 'Your proposal was approved',
        message: `"${idea.title}" is now live on the public feed.`,
        ideaId: idea.id,
      });
    }

    await this.cache.invalidateIdeaCaches(id);
    this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
    void this.embeddings
      .indexIdea(
        updated.id,
        updated.title,
        updated.description,
        updated.category,
        updated.tags,
      )
      .catch(() => undefined);
    return updated;
  }

  async rejectIdea(id: string, reason: string, admin: SafeUser) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found.');

    const cleanReason = reason.trim();
    const updated = await this.prisma.idea.update({
      where: { id },
      data: {
        status: IdeaStatus.REJECTED,
        isPinned: false,
        rejectionReason: cleanReason,
      },
    });

    await this.logAction(
      admin.id,
      'REJECT_IDEA',
      'Idea',
      id,
      `Rejected "${idea.title}": ${cleanReason}`,
    );

    if (idea.authorId !== admin.id) {
      await this.notifications.enqueue({
        userId: idea.authorId,
        type: 'IDEA_REJECTED',
        title: 'Proposal needs changes',
        message: `"${idea.title}" was not accepted: ${cleanReason}`,
        ideaId: idea.id,
      });
    }

    await this.cache.invalidateIdeaCaches(id);
    this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
    void this.embeddings
      .indexIdea(
        updated.id,
        updated.title,
        updated.description,
        updated.category,
        updated.tags,
      )
      .catch(() => undefined);
    return updated;
  }

  async togglePin(id: string, admin: SafeUser) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found.');
    if (idea.status !== IdeaStatus.APPROVED) {
      throw new BadRequestException('Only approved ideas can be pinned.');
    }

    const updated = await this.prisma.idea.update({
      where: { id },
      data: { isPinned: !idea.isPinned },
    });

    await this.logAction(
      admin.id,
      updated.isPinned ? 'PIN_IDEA' : 'UNPIN_IDEA',
      'Idea',
      id,
      `${updated.isPinned ? 'Pinned' : 'Unpinned'} "${idea.title}"`,
    );

    await this.cache.invalidateIdeaCaches(id);
    this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
    void this.embeddings
      .indexIdea(
        updated.id,
        updated.title,
        updated.description,
        updated.category,
        updated.tags,
      )
      .catch(() => undefined);
    return updated;
  }

  async unpublish(id: string, admin: SafeUser) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found.');

    const updated = await this.prisma.idea.update({
      where: { id },
      data: { status: IdeaStatus.ARCHIVED, isPinned: false },
    });

    await this.logAction(
      admin.id,
      'ARCHIVE_IDEA',
      'Idea',
      id,
      `Unpublished "${idea.title}"`,
    );

    await this.cache.invalidateIdeaCaches(id);
    this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
    void this.embeddings
      .indexIdea(
        updated.id,
        updated.title,
        updated.description,
        updated.category,
        updated.tags,
      )
      .catch(() => undefined);
    return updated;
  }

  async republish(id: string, admin: SafeUser) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found.');

    const updated = await this.prisma.idea.update({
      where: { id },
      data: {
        status: IdeaStatus.APPROVED,
        publishedAt: idea.publishedAt ?? new Date(),
      },
    });

    await this.logAction(
      admin.id,
      'REPUBLISH_IDEA',
      'Idea',
      id,
      `Republished "${idea.title}"`,
    );

    await this.cache.invalidateIdeaCaches(id);
    this.realtime.emitIdeaUpdated({ ideaId: id, status: updated.status });
    void this.embeddings
      .indexIdea(
        updated.id,
        updated.title,
        updated.description,
        updated.category,
        updated.tags,
      )
      .catch(() => undefined);
    return updated;
  }

  async checkIsAdmin(user: SafeUser) {
    return user.role === UserRole.ADMIN;
  }
}
