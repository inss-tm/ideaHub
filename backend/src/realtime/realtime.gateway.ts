import { Logger, Optional } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { resolveJwtSecret } from '../auth/jwt.config';
import { RedisCacheService } from '../cache/redis-cache.service';

const WORKSPACE_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface WorkspaceTask {
  id: string;
  text: string;
  done: boolean;
  author: string;
}

export interface WorkspaceState {
  notes: string;
  tasks: WorkspaceTask[];
  updatedAt: string;
  updatedBy: string;
}

interface PresenceUser {
  socketId: string;
  username: string;
}

@WebSocketGateway({
  namespace: '/realtime',
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class RealtimeGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  private readonly logger = new Logger(RealtimeGateway.name);
  private readonly workspaces = new Map<string, WorkspaceState>();
  private readonly roomPresence = new Map<string, PresenceUser[]>();

  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @Optional() private readonly cache?: RedisCacheService,
  ) {}

  private workspaceKey(ideaId: string): string {
    return `workspace:state:${ideaId}`;
  }

  private async getWorkspaceState(
    ideaId: string,
    fallbackUser: string,
  ): Promise<WorkspaceState> {
    const cached = await this.cache?.get<WorkspaceState>(
      this.workspaceKey(ideaId),
    );
    if (cached) {
      this.workspaces.set(ideaId, cached);
      return cached;
    }

    return (
      this.workspaces.get(ideaId) ?? {
        notes: '',
        tasks: [],
        updatedAt: new Date().toISOString(),
        updatedBy: fallbackUser,
      }
    );
  }

  handleConnection(client: Socket) {
    const token =
      (client.handshake.auth?.token as string | undefined) ||
      (client.handshake.query?.token as string | undefined);

    if (!token) return;

    try {
      const payload = this.jwtService.verify<{ sub: string }>(token, {
        secret: resolveJwtSecret(this.configService),
      });
      if (payload?.sub) {
        void client.join(`user:${payload.sub}`);
      }
    } catch {
      this.logger.debug(`Socket ${client.id} connected without valid JWT`);
    }
  }

  handleDisconnect(client: Socket) {
    for (const [room, users] of this.roomPresence.entries()) {
      const filtered = users.filter((u) => u.socketId !== client.id);
      if (filtered.length !== users.length) {
        this.roomPresence.set(room, filtered);
        this.server?.to(room).emit('workspace:presence', filtered);
      }
    }
  }

  @SubscribeMessage('workspace:join')
  async handleWorkspaceJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { ideaId: string; username?: string },
  ) {
    const room = `workspace:${payload.ideaId}`;
    void client.join(room);

    const username = payload.username || 'Guest';
    const current = this.roomPresence.get(room) ?? [];
    const nextPresence = [
      ...current.filter((u) => u.socketId !== client.id),
      { socketId: client.id, username },
    ];
    this.roomPresence.set(room, nextPresence);

    const state = await this.getWorkspaceState(payload.ideaId, username);

    client.emit('workspace:state', state);
    this.server?.to(room).emit('workspace:presence', nextPresence);
  }

  @SubscribeMessage('workspace:leave')
  handleWorkspaceLeave(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { ideaId: string },
  ) {
    const room = `workspace:${payload.ideaId}`;
    void client.leave(room);
    const current = this.roomPresence.get(room) ?? [];
    const nextPresence = current.filter((u) => u.socketId !== client.id);
    this.roomPresence.set(room, nextPresence);
    this.server?.to(room).emit('workspace:presence', nextPresence);
  }

  @SubscribeMessage('workspace:update')
  async handleWorkspaceUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody()
    payload: {
      ideaId: string;
      notes: string;
      tasks: WorkspaceTask[];
      username?: string;
    },
  ) {
    const room = `workspace:${payload.ideaId}`;
    const state: WorkspaceState = {
      notes: payload.notes,
      tasks: payload.tasks,
      updatedAt: new Date().toISOString(),
      updatedBy: payload.username || 'Member',
    };
    this.workspaces.set(payload.ideaId, state);
    await this.cache?.set(
      this.workspaceKey(payload.ideaId),
      state,
      WORKSPACE_TTL_SECONDS,
    );
    client.to(room).emit('workspace:state', state);
  }

  emitIdeaVoted(payload: {
    ideaId: string;
    userId: string;
    voted: boolean;
    votesCount: number;
  }) {
    this.server?.emit('idea:voted', payload);
  }

  emitCommentAdded(payload: { ideaId: string; comment: unknown }) {
    this.server?.emit('comment:added', payload);
  }

  emitCommentDeleted(payload: { ideaId: string; commentId: string }) {
    this.server?.emit('comment:deleted', payload);
  }

  emitIdeaUpdated(payload: { ideaId: string; status?: string }) {
    this.server?.emit('idea:updated', payload);
  }

  emitNotification(userId: string, notification: unknown) {
    this.server?.to(`user:${userId}`).emit('notification:new', notification);
  }
}
