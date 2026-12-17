import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';

export const CLOUDINARY_MAX_AVATAR_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_AVATAR_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
]);

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);
  private readonly cloudName: string;
  private readonly apiKey: string;
  private readonly apiSecret: string;
  private readonly avatarFolder: string;
  private readonly configured: boolean;

  constructor(configService: ConfigService) {
    this.cloudName =
      configService.get<string>('CLOUDINARY_CLOUD_NAME')?.trim() || '';
    this.apiKey = configService.get<string>('CLOUDINARY_API_KEY')?.trim() || '';
    this.apiSecret =
      configService.get<string>('CLOUDINARY_API_SECRET')?.trim() || '';
    this.avatarFolder =
      configService.get<string>('CLOUDINARY_AVATAR_FOLDER')?.trim() ||
      'ideahub/avatars';

    this.configured = Boolean(this.cloudName && this.apiKey && this.apiSecret);
    if (this.configured) {
      cloudinary.config({
        cloud_name: this.cloudName,
        api_key: this.apiKey,
        api_secret: this.apiSecret,
        secure: true,
      });
    } else {
      this.logger.log(
        'Cloudinary credentials not configured; Cloudinary avatar uploads disabled.',
      );
    }
  }

  isConfigured(): boolean {
    return this.configured;
  }

  private assertConfigured(): void {
    if (!this.configured) {
      throw new ServiceUnavailableException(
        'Cloudinary is not configured on the server.',
      );
    }
  }

  validateAvatarFile(contentType: string, sizeBytes?: number): void {
    const normalized = contentType.toLowerCase().split(';')[0].trim();
    if (!ALLOWED_AVATAR_TYPES.has(normalized)) {
      throw new BadRequestException(
        'Avatar must be a PNG, JPEG, WEBP, or GIF image.',
      );
    }
    if (
      typeof sizeBytes === 'number' &&
      sizeBytes > CLOUDINARY_MAX_AVATAR_BYTES
    ) {
      throw new BadRequestException('Avatar image must be smaller than 5 MB.');
    }
  }

  createSignedAvatarUploadParams(userId: string): {
    cloudName: string;
    apiKey: string;
    timestamp: number;
    signature: string;
    folder: string;
    publicId: string;
    transformation: string;
  } {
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

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      this.apiSecret,
    );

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

  async uploadAvatarBuffer(
    buffer: Buffer,
    userId: string,
    contentType: string,
  ): Promise<{ url: string; publicId: string }> {
    this.assertConfigured();
    this.validateAvatarFile(contentType, buffer.length);

    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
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
        },
        (error, result) => {
          if (error || !result) {
            reject(
              error ?? new Error('Cloudinary did not return an upload result.'),
            );
            return;
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        },
      );

      stream.end(buffer);
    });
  }
}
