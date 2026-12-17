import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RedisCacheService } from '../cache/redis-cache.service';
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
export declare class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwtService;
    private readonly configService;
    private readonly cache?;
    private readonly logger;
    private readonly workspaces;
    private readonly roomPresence;
    server: Server;
    constructor(jwtService: JwtService, configService: ConfigService, cache?: RedisCacheService | undefined);
    private workspaceKey;
    private getWorkspaceState;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleWorkspaceJoin(client: Socket, payload: {
        ideaId: string;
        username?: string;
    }): Promise<void>;
    handleWorkspaceLeave(client: Socket, payload: {
        ideaId: string;
    }): void;
    handleWorkspaceUpdate(client: Socket, payload: {
        ideaId: string;
        notes: string;
        tasks: WorkspaceTask[];
        username?: string;
    }): Promise<void>;
    emitIdeaVoted(payload: {
        ideaId: string;
        userId: string;
        voted: boolean;
        votesCount: number;
    }): void;
    emitCommentAdded(payload: {
        ideaId: string;
        comment: unknown;
    }): void;
    emitCommentDeleted(payload: {
        ideaId: string;
        commentId: string;
    }): void;
    emitIdeaUpdated(payload: {
        ideaId: string;
        status?: string;
    }): void;
    emitNotification(userId: string, notification: unknown): void;
}
