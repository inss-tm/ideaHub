import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import {
  CurrentUser,
  SafeUser,
} from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { UserRole } from '@prisma/client';
import { CloudinaryService } from './cloudinary.service';
import { DeleteR2ObjectDto, PresignR2Dto } from './dto/storage.dto';
import { R2_MAX_FILE_BYTES, R2StorageService } from './r2-storage.service';

@Controller('storage')
export class StorageController {
  constructor(
    private readonly r2: R2StorageService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  @Get('status')
  getStatus() {
    return {
      r2Configured: this.r2.isConfigured(),
      cloudinaryConfigured: this.cloudinary.isConfigured(),
    };
  }

  @Post('r2/presign')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  createR2PresignedUrl(
    @CurrentUser() user: SafeUser,
    @Body() dto: PresignR2Dto,
  ) {
    return this.r2.createPresignedUploadUrl({
      userId: user.id,
      filename: dto.filename,
      contentType: dto.contentType,
      sizeBytes: dto.sizeBytes,
    });
  }

  @Post('r2/upload')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: R2_MAX_FILE_BYTES },
    }),
  )
  async uploadToR2(
    @CurrentUser() user: SafeUser,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No file provided.');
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

  @Delete('r2/object')
  @UseGuards(JwtAuthGuard)
  async deleteR2Object(
    @CurrentUser() user: SafeUser,
    @Body() dto: DeleteR2ObjectDto,
  ) {
    const ownedPrefix = `attachments/${user.id}/`;
    if (user.role !== UserRole.ADMIN && !dto.key.startsWith(ownedPrefix)) {
      throw new ForbiddenException(
        'You can only delete your own uploaded files.',
      );
    }
    await this.r2.deleteObject(dto.key);
    return { deleted: true, key: dto.key };
  }

  @Get('cloudinary/signature')
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  getCloudinaryAvatarSignature(@CurrentUser() user: SafeUser) {
    return this.cloudinary.createSignedAvatarUploadParams(user.id);
  }
}
