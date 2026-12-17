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
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdeasController = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const optional_jwt_auth_guard_1 = require("../common/guards/optional-jwt-auth.guard");
const idea_dto_1 = require("./dto/idea.dto");
const ideas_service_1 = require("./ideas.service");
let IdeasController = class IdeasController {
    ideasService;
    constructor(ideasService) {
        this.ideasService = ideasService;
    }
    findPublicFeed(query, res, user) {
        res.setHeader('Vary', 'Authorization');
        res.setHeader('Cache-Control', user
            ? 'private, max-age=15, stale-while-revalidate=30'
            : 'public, max-age=15, s-maxage=30, stale-while-revalidate=60');
        return this.ideasService.findPublicFeed(query, user?.id);
    }
    findMine(user) {
        return this.ideasService.findMine(user.id);
    }
    findOne(id, res, user) {
        res.setHeader('Vary', 'Authorization');
        res.setHeader('Cache-Control', user
            ? 'private, max-age=15, stale-while-revalidate=30'
            : 'public, max-age=15, s-maxage=30, stale-while-revalidate=60');
        return this.ideasService.findOne(id, user);
    }
    create(user, dto) {
        return this.ideasService.create(user, dto);
    }
    update(id, user, dto) {
        return this.ideasService.update(id, user, dto);
    }
    remove(id, user) {
        return this.ideasService.remove(id, user);
    }
    toggleVote(id, user) {
        return this.ideasService.toggleVote(id, user);
    }
    addComment(id, user, dto) {
        return this.ideasService.addComment(id, user, dto);
    }
    deleteComment(id, user) {
        return this.ideasService.deleteComment(id, user);
    }
};
exports.IdeasController = IdeasController;
__decorate([
    (0, common_1.Get)('ideas'),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [idea_dto_1.QueryIdeasDto, Object, Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "findPublicFeed", null);
__decorate([
    (0, common_1.Get)('ideas/mine'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "findMine", null);
__decorate([
    (0, common_1.Get)('ideas/:id'),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('ideas'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 10, ttl: 60000 } }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, idea_dto_1.CreateIdeaDto]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('ideas/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, idea_dto_1.UpdateIdeaDto]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('ideas/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('ideas/:id/vote'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 30, ttl: 60000 } }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "toggleVote", null);
__decorate([
    (0, common_1.Post)('ideas/:id/comments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 20, ttl: 60000 } }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, idea_dto_1.CreateCommentDto]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "addComment", null);
__decorate([
    (0, common_1.Delete)('comments/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], IdeasController.prototype, "deleteComment", null);
exports.IdeasController = IdeasController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [ideas_service_1.IdeasService])
], IdeasController);
//# sourceMappingURL=ideas.controller.js.map