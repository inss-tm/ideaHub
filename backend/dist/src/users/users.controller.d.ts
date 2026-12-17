import { SafeUser } from '../common/decorators/current-user.decorator';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getMe(user: SafeUser): SafeUser;
    updateMe(user: SafeUser, dto: UpdateProfileDto): Promise<{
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
    uploadAvatar(user: SafeUser, file?: Express.Multer.File): Promise<{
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
