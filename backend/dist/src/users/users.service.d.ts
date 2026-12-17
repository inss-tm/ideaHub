import { RedisCacheService } from '../cache/redis-cache.service';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../storage/cloudinary.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class UsersService {
    private readonly prisma;
    private readonly cache;
    private readonly cloudinary;
    constructor(prisma: PrismaService, cache: RedisCacheService, cloudinary: CloudinaryService);
    updateProfile(userId: string, dto: UpdateProfileDto): Promise<{
        id: string;
        username: string;
        email: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        bio: string;
        avatarUrl: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    uploadAvatar(userId: string, file?: Express.Multer.File): Promise<{
        user: {
            id: string;
            username: string;
            email: string;
            name: string;
            role: import(".prisma/client").$Enums.UserRole;
            bio: string;
            avatarUrl: string;
            createdAt: Date;
            updatedAt: Date;
        };
        avatarUrl: string;
        publicId: string;
    }>;
}
