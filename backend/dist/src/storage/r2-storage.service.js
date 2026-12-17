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
var R2StorageService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.R2StorageService = exports.R2_MAX_FILE_BYTES = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
exports.R2_MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_CONTENT_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'application/pdf',
    'text/plain',
    'text/markdown',
    'application/zip',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);
let R2StorageService = R2StorageService_1 = class R2StorageService {
    configService;
    logger = new common_1.Logger(R2StorageService_1.name);
    client;
    bucket;
    publicUrl;
    constructor(configService) {
        this.configService = configService;
        const accountId = configService.get('R2_ACCOUNT_ID')?.trim() || '';
        const accessKeyId = configService.get('R2_ACCESS_KEY_ID')?.trim() || '';
        const secretAccessKey = configService.get('R2_SECRET_ACCESS_KEY')?.trim() || '';
        this.bucket = configService.get('R2_BUCKET_NAME')?.trim() || '';
        this.publicUrl = (configService.get('R2_PUBLIC_URL')?.trim() || '').replace(/\/+$/, '');
        const customEndpoint = configService.get('R2_ENDPOINT')?.trim() || '';
        const endpoint = customEndpoint ||
            (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
        if (endpoint && accessKeyId && secretAccessKey && this.bucket) {
            this.client = new client_s3_1.S3Client({
                region: 'auto',
                endpoint,
                credentials: {
                    accessKeyId,
                    secretAccessKey,
                },
            });
        }
        else {
            this.client = null;
            this.logger.log('Cloudflare R2 credentials not configured; R2 uploads disabled.');
        }
    }
    isConfigured() {
        return this.client !== null;
    }
    assertConfigured() {
        if (!this.client) {
            throw new common_1.ServiceUnavailableException('Cloudflare R2 storage is not configured on the server.');
        }
        return this.client;
    }
    validateFileMeta(contentType, sizeBytes) {
        const normalized = contentType.toLowerCase().split(';')[0].trim();
        if (!ALLOWED_CONTENT_TYPES.has(normalized)) {
            throw new common_1.BadRequestException(`Unsupported file type: ${normalized}. Allowed: PNG, JPEG, WEBP, GIF, PDF, TXT, MD, ZIP, DOCX.`);
        }
        if (typeof sizeBytes === 'number' && sizeBytes > exports.R2_MAX_FILE_BYTES) {
            throw new common_1.BadRequestException('File exceeds the 10 MB size limit.');
        }
    }
    buildObjectKey(userId, filename) {
        const base = filename
            .replace(/[^a-zA-Z0-9._-]/g, '_')
            .replace(/_{2,}/g, '_')
            .slice(-80);
        const safeName = base || 'file';
        const rand = Math.random().toString(36).slice(2, 8);
        return `attachments/${userId}/${Date.now()}-${rand}-${safeName}`;
    }
    getPublicUrl(key) {
        if (this.publicUrl) {
            return `${this.publicUrl}/${key}`;
        }
        return '';
    }
    async createPresignedUploadUrl(input) {
        const client = this.assertConfigured();
        this.validateFileMeta(input.contentType, input.sizeBytes);
        const key = this.buildObjectKey(input.userId, input.filename);
        const expiresInSeconds = 300;
        const command = new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ContentType: input.contentType,
        });
        const uploadUrl = await (0, s3_request_presigner_1.getSignedUrl)(client, command, {
            expiresIn: expiresInSeconds,
        });
        const publicUrl = this.getPublicUrl(key) || (await this.createPresignedDownloadUrl(key));
        return { uploadUrl, key, publicUrl, expiresInSeconds };
    }
    async uploadBuffer(input) {
        const client = this.assertConfigured();
        this.validateFileMeta(input.contentType, input.buffer.length);
        const key = this.buildObjectKey(input.userId, input.filename);
        await client.send(new client_s3_1.PutObjectCommand({
            Bucket: this.bucket,
            Key: key,
            Body: input.buffer,
            ContentType: input.contentType,
        }));
        const url = this.getPublicUrl(key) || (await this.createPresignedDownloadUrl(key));
        return {
            key,
            url,
            size: input.buffer.length,
            contentType: input.contentType,
        };
    }
    async createPresignedDownloadUrl(key, expiresInSeconds = 3600) {
        const client = this.assertConfigured();
        const command = new client_s3_1.GetObjectCommand({
            Bucket: this.bucket,
            Key: key,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(client, command, { expiresIn: expiresInSeconds });
    }
    async deleteObject(key) {
        const client = this.assertConfigured();
        await client.send(new client_s3_1.DeleteObjectCommand({
            Bucket: this.bucket,
            Key: key,
        }));
    }
};
exports.R2StorageService = R2StorageService;
exports.R2StorageService = R2StorageService = R2StorageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], R2StorageService);
//# sourceMappingURL=r2-storage.service.js.map