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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const redis_cache_service_1 = require("../cache/redis-cache.service");
const prisma_service_1 = require("../prisma/prisma.service");
const cloudinary_service_1 = require("../storage/cloudinary.service");
let UsersService = class UsersService {
    prisma;
    cache;
    cloudinary;
    constructor(prisma, cache, cloudinary) {
        this.prisma = prisma;
        this.cache = cache;
        this.cloudinary = cloudinary;
    }
    async updateProfile(userId, dto) {
        const username = dto.username.trim().toLowerCase().replace(/^@/, '');
        const name = dto.name.trim();
        const conflict = await this.prisma.user.findFirst({
            where: {
                username,
                NOT: { id: userId },
            },
        });
        if (conflict) {
            throw new common_1.ConflictException('That username is already taken.');
        }
        const updated = await this.prisma.user.update({
            where: { id: userId },
            data: {
                name,
                username,
                bio: (dto.bio ?? '').trim(),
                avatarUrl: (dto.avatarUrl ?? '').trim(),
            },
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                bio: true,
                avatarUrl: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        await this.cache.invalidateIdeaCaches();
        return updated;
    }
    async uploadAvatar(userId, file) {
        if (!file) {
            throw new common_1.BadRequestException('No avatar image file provided.');
        }
        const uploaded = await this.cloudinary.uploadAvatarBuffer(file.buffer, userId, file.mimetype);
        const updated = await this.prisma.user.update({
            where: { id: userId },
            data: { avatarUrl: uploaded.url },
            select: {
                id: true,
                name: true,
                username: true,
                email: true,
                role: true,
                bio: true,
                avatarUrl: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        await this.cache.invalidateIdeaCaches();
        return {
            user: updated,
            avatarUrl: uploaded.url,
            publicId: uploaded.publicId,
        };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_cache_service_1.RedisCacheService,
        cloudinary_service_1.CloudinaryService])
], UsersService);
//# sourceMappingURL=users.service.js.map