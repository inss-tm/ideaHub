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
var CloudinaryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryService = exports.CLOUDINARY_MAX_AVATAR_BYTES = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cloudinary_1 = require("cloudinary");
exports.CLOUDINARY_MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/gif',
]);
let CloudinaryService = CloudinaryService_1 = class CloudinaryService {
    logger = new common_1.Logger(CloudinaryService_1.name);
    cloudName;
    apiKey;
    apiSecret;
    avatarFolder;
    configured;
    constructor(configService) {
        this.cloudName =
            configService.get('CLOUDINARY_CLOUD_NAME')?.trim() || '';
        this.apiKey = configService.get('CLOUDINARY_API_KEY')?.trim() || '';
        this.apiSecret =
            configService.get('CLOUDINARY_API_SECRET')?.trim() || '';
        this.avatarFolder =
            configService.get('CLOUDINARY_AVATAR_FOLDER')?.trim() ||
                'ideahub/avatars';
        this.configured = Boolean(this.cloudName && this.apiKey && this.apiSecret);
        if (this.configured) {
            cloudinary_1.v2.config({
                cloud_name: this.cloudName,
                api_key: this.apiKey,
                api_secret: this.apiSecret,
                secure: true,
            });
        }
        else {
            this.logger.log('Cloudinary credentials not configured; Cloudinary avatar uploads disabled.');
        }
    }
    isConfigured() {
        return this.configured;
    }
    assertConfigured() {
        if (!this.configured) {
            throw new common_1.ServiceUnavailableException('Cloudinary is not configured on the server.');
        }
    }
    validateAvatarFile(contentType, sizeBytes) {
        const normalized = contentType.toLowerCase().split(';')[0].trim();
        if (!ALLOWED_AVATAR_TYPES.has(normalized)) {
            throw new common_1.BadRequestException('Avatar must be a PNG, JPEG, WEBP, or GIF image.');
        }
        if (typeof sizeBytes === 'number' &&
            sizeBytes > exports.CLOUDINARY_MAX_AVATAR_BYTES) {
            throw new common_1.BadRequestException('Avatar image must be smaller than 5 MB.');
        }
    }
    createSignedAvatarUploadParams(userId) {
        this.assertConfigured();
        const timestamp = Math.round(Date.now() / 1000);
        const publicId = `avatar_${userId}`;
        const transformation = 'c_fill,g_face,h_256,w_256,q_auto,f_auto';
        const paramsToSign = {
            folder: this.avatarFolder,
            overwrite: true,
            public_id: publicId,
            timestamp,
            transformation,
        };
        const signature = cloudinary_1.v2.utils.api_sign_request(paramsToSign, this.apiSecret);
        return {
            cloudName: this.cloudName,
            apiKey: this.apiKey,
            timestamp,
            signature,
            folder: this.avatarFolder,
            publicId,
            transformation,
        };
    }
    async uploadAvatarBuffer(buffer, userId, contentType) {
        this.assertConfigured();
        this.validateAvatarFile(contentType, buffer.length);
        return new Promise((resolve, reject) => {
            const stream = cloudinary_1.v2.uploader.upload_stream({
                folder: this.avatarFolder,
                public_id: `avatar_${userId}`,
                overwrite: true,
                invalidate: true,
                resource_type: 'image',
                transformation: [
                    {
                        width: 256,
                        height: 256,
                        crop: 'fill',
                        gravity: 'face',
                        quality: 'auto',
                        fetch_format: 'auto',
                    },
                ],
            }, (error, result) => {
                if (error || !result) {
                    reject(error ?? new Error('Cloudinary did not return an upload result.'));
                    return;
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                });
            });
            stream.end(buffer);
        });
    }
};
exports.CloudinaryService = CloudinaryService;
exports.CloudinaryService = CloudinaryService = CloudinaryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CloudinaryService);
//# sourceMappingURL=cloudinary.service.js.map