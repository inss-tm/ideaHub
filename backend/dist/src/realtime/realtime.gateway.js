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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var RealtimeGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RealtimeGateway = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_config_1 = require("../auth/jwt.config");
const redis_cache_service_1 = require("../cache/redis-cache.service");
const WORKSPACE_TTL_SECONDS = 60 * 60 * 24 * 7;
let RealtimeGateway = RealtimeGateway_1 = class RealtimeGateway {
    jwtService;
    configService;
    cache;
    logger = new common_1.Logger(RealtimeGateway_1.name);
    workspaces = new Map();
    roomPresence = new Map();
    server;
    constructor(jwtService, configService, cache) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.cache = cache;
    }
    workspaceKey(ideaId) {
        return `workspace:state:${ideaId}`;
    }
    async getWorkspaceState(ideaId, fallbackUser) {
        const cached = await this.cache?.get(this.workspaceKey(ideaId));
        if (cached) {
            this.workspaces.set(ideaId, cached);
            return cached;
        }
        return (this.workspaces.get(ideaId) ?? {
            notes: '',
            tasks: [],
            updatedAt: new Date().toISOString(),
            updatedBy: fallbackUser,
        });
    }
    handleConnection(client) {
        const token = client.handshake.auth?.token ||
            client.handshake.query?.token;
        if (!token)
            return;
        try {
            const payload = this.jwtService.verify(token, {
                secret: (0, jwt_config_1.resolveJwtSecret)(this.configService),
            });
            if (payload?.sub) {
                void client.join(`user:${payload.sub}`);
            }
        }
        catch {
            this.logger.debug(`Socket ${client.id} connected without valid JWT`);
        }
    }
    handleDisconnect(client) {
        for (const [room, users] of this.roomPresence.entries()) {
            const filtered = users.filter((u) => u.socketId !== client.id);
            if (filtered.length !== users.length) {
                this.roomPresence.set(room, filtered);
                this.server?.to(room).emit('workspace:presence', filtered);
            }
        }
    }
    async handleWorkspaceJoin(client, payload) {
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
    handleWorkspaceLeave(client, payload) {
        const room = `workspace:${payload.ideaId}`;
        void client.leave(room);
        const current = this.roomPresence.get(room) ?? [];
        const nextPresence = current.filter((u) => u.socketId !== client.id);
        this.roomPresence.set(room, nextPresence);
        this.server?.to(room).emit('workspace:presence', nextPresence);
    }
    async handleWorkspaceUpdate(client, payload) {
        const room = `workspace:${payload.ideaId}`;
        const state = {
            notes: payload.notes,
            tasks: payload.tasks,
            updatedAt: new Date().toISOString(),
            updatedBy: payload.username || 'Member',
        };
        this.workspaces.set(payload.ideaId, state);
        await this.cache?.set(this.workspaceKey(payload.ideaId), state, WORKSPACE_TTL_SECONDS);
        client.to(room).emit('workspace:state', state);
    }
    emitIdeaVoted(payload) {
        this.server?.emit('idea:voted', payload);
    }
    emitCommentAdded(payload) {
        this.server?.emit('comment:added', payload);
    }
    emitCommentDeleted(payload) {
        this.server?.emit('comment:deleted', payload);
    }
    emitIdeaUpdated(payload) {
        this.server?.emit('idea:updated', payload);
    }
    emitNotification(userId, notification) {
        this.server?.to(`user:${userId}`).emit('notification:new', notification);
    }
};
exports.RealtimeGateway = RealtimeGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], RealtimeGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('workspace:join'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], RealtimeGateway.prototype, "handleWorkspaceJoin", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('workspace:leave'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], RealtimeGateway.prototype, "handleWorkspaceLeave", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('workspace:update'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], RealtimeGateway.prototype, "handleWorkspaceUpdate", null);
exports.RealtimeGateway = RealtimeGateway = RealtimeGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        namespace: '/realtime',
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:3000',
            credentials: true,
        },
    }),
    __param(2, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        redis_cache_service_1.RedisCacheService])
], RealtimeGateway);
//# sourceMappingURL=realtime.gateway.js.map