import { SafeUser } from '../common/decorators/current-user.decorator';
import { CloudinaryService } from './cloudinary.service';
import { DeleteR2ObjectDto, PresignR2Dto } from './dto/storage.dto';
import { R2StorageService } from './r2-storage.service';
export declare class StorageController {
    private readonly r2;
    private readonly cloudinary;
    constructor(r2: R2StorageService, cloudinary: CloudinaryService);
    getStatus(): {
        r2Configured: boolean;
        cloudinaryConfigured: boolean;
    };
    createR2PresignedUrl(user: SafeUser, dto: PresignR2Dto): Promise<{
        uploadUrl: string;
        key: string;
        publicUrl: string;
        expiresInSeconds: number;
    }>;
    uploadToR2(user: SafeUser, file?: Express.Multer.File): Promise<{
        name: string;
        key: string;
        url: string;
        size: number;
        contentType: string;
    }>;
    deleteR2Object(user: SafeUser, dto: DeleteR2ObjectDto): Promise<{
        deleted: boolean;
        key: string;
    }>;
    getCloudinaryAvatarSignature(user: SafeUser): {
        cloudName: string;
        apiKey: string;
        timestamp: number;
        signature: string;
        folder: string;
        publicId: string;
        transformation: string;
    };
}
