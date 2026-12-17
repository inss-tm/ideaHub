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
exports.StorageController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const throttler_1 = require("@nestjs/throttler");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const client_1 = require("@prisma/client");
const cloudinary_service_1 = require("./cloudinary.service");
const storage_dto_1 = require("./dto/storage.dto");
const r2_storage_service_1 = require("./r2-storage.service");
let StorageController = class StorageController {
    r2;
    cloudinary;
    constructor(r2, cloudinary) {
        this.r2 = r2;
        this.cloudinary = cloudinary;
    }
    getStatus() {
        return {
            r2Configured: this.r2.isConfigured(),
            cloudinaryConfigured: this.cloudinary.isConfigured(),
        };
    }
    createR2PresignedUrl(user, dto) {
        return this.r2.createPresignedUploadUrl({
            userId: user.id,
            filename: dto.filename,
            contentType: dto.contentType,
            sizeBytes: dto.sizeBytes,
        });
    }
    async uploadToR2(user, file) {
        if (!file) {
            throw new common_1.BadRequestException('No file provided.');
        }
        const uploaded = await this.r2.uploadBuffer({
            userId: user.id,
            filename: file.originalname,
            contentType: file.mimetype,
            buffer: file.buffer,
        });
        return {
            ...uploaded,
            name: file.originalname,
        };
    }
    async deleteR2Object(user, dto) {
        const ownedPrefix = `attachments/${user.id}/`;
        if (user.role !== client_1.UserRole.ADMIN && !dto.key.startsWith(ownedPrefix)) {
            throw new common_1.ForbiddenException('You can only delete your own uploaded files.');
        }
        await this.r2.deleteObject(dto.key);
        return { deleted: true, key: dto.key };
    }
    getCloudinaryAvatarSignature(user) {
        return this.cloudinary.createSignedAvatarUploadParams(user.id);
    }
};
exports.StorageController = StorageController;
__decorate([
    (0, common_1.Get)('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], StorageController.prototype, "getStatus", null);
__decorate([
    (0, common_1.Post)('r2/presign'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 20, ttl: 60000 } }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, storage_dto_1.PresignR2Dto]),
    __metadata("design:returntype", void 0)
], StorageController.prototype, "createR2PresignedUrl", null);
__decorate([
    (0, common_1.Post)('r2/upload'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 20, ttl: 60000 } }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: { fileSize: r2_storage_service_1.R2_MAX_FILE_BYTES },
    })),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StorageController.prototype, "uploadToR2", null);
__decorate([
    (0, common_1.Delete)('r2/object'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, storage_dto_1.DeleteR2ObjectDto]),
    __metadata("design:returntype", Promise)
], StorageController.prototype, "deleteR2Object", null);
__decorate([
    (0, common_1.Get)('cloudinary/signature'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, throttler_1.Throttle)({ default: { limit: 20, ttl: 60000 } }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StorageController.prototype, "getCloudinaryAvatarSignature", null);
exports.StorageController = StorageController = __decorate([
    (0, common_1.Controller)('storage'),
    __metadata("design:paramtypes", [r2_storage_service_1.R2StorageService,
        cloudinary_service_1.CloudinaryService])
], StorageController);
//# sourceMappingURL=storage.controller.js.map