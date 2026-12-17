import { ConfigService } from '@nestjs/config';
export declare const CLOUDINARY_MAX_AVATAR_BYTES: number;
export declare class CloudinaryService {
    private readonly logger;
    private readonly cloudName;
    private readonly apiKey;
    private readonly apiSecret;
    private readonly avatarFolder;
    private readonly configured;
    constructor(configService: ConfigService);
    isConfigured(): boolean;
    private assertConfigured;
    validateAvatarFile(contentType: string, sizeBytes?: number): void;
    createSignedAvatarUploadParams(userId: string): {
        cloudName: string;
        apiKey: string;
        timestamp: number;
        signature: string;
        folder: string;
        publicId: string;
        transformation: string;
    };
    uploadAvatarBuffer(buffer: Buffer, userId: string, contentType: string): Promise<{
        url: string;
        publicId: string;
    }>;
}
