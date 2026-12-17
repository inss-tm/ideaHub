import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { RedisCacheService } from '../cache/redis-cache.service';
import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from '../storage/cloudinary.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const username = dto.username.trim().toLowerCase().replace(/^@/, '');
    const name = dto.name.trim();

    const conflict = await this.prisma.user.findFirst({
      where: {
        username,
        NOT: { id: userId },
      },
    });
    if (conflict) {
      throw new ConflictException('That username is already taken.');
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

  async uploadAvatar(userId: string, file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No avatar image file provided.');
    }

    const uploaded = await this.cloudinary.uploadAvatarBuffer(
      file.buffer,
      userId,
      file.mimetype,
    );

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
}
