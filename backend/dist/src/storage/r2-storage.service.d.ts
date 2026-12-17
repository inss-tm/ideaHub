import { ConfigService } from '@nestjs/config';
export declare const R2_MAX_FILE_BYTES: number;
export declare class R2StorageService {
    private readonly configService;
    private readonly logger;
    private readonly client;
    private readonly bucket;
    private readonly publicUrl;
    constructor(configService: ConfigService);
    isConfigured(): boolean;
    private assertConfigured;
    validateFileMeta(contentType: string, sizeBytes?: number): void;
    buildObjectKey(userId: string, filename: string): string;
    getPublicUrl(key: string): string;
    createPresignedUploadUrl(input: {
        userId: string;
        filename: string;
        contentType: string;
        sizeBytes?: number;
    }): Promise<{
        uploadUrl: string;
        key: string;
        publicUrl: string;
        expiresInSeconds: number;
    }>;
    uploadBuffer(input: {
        userId: string;
        filename: string;
        contentType: string;
        buffer: Buffer;
    }): Promise<{
        key: string;
        url: string;
        size: number;
        contentType: string;
    }>;
    createPresignedDownloadUrl(key: string, expiresInSeconds?: number): Promise<string>;
    deleteObject(key: string): Promise<void>;
}
