import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export const R2_MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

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

@Injectable()
export class R2StorageService {
  private readonly logger = new Logger(R2StorageService.name);
  private readonly client: S3Client | null;
  private readonly bucket: string;
  private readonly publicUrl: string;

  constructor(private readonly configService: ConfigService) {
    const accountId = configService.get<string>('R2_ACCOUNT_ID')?.trim() || '';
    const accessKeyId =
      configService.get<string>('R2_ACCESS_KEY_ID')?.trim() || '';
    const secretAccessKey =
      configService.get<string>('R2_SECRET_ACCESS_KEY')?.trim() || '';
    this.bucket = configService.get<string>('R2_BUCKET_NAME')?.trim() || '';
    this.publicUrl = (
      configService.get<string>('R2_PUBLIC_URL')?.trim() || ''
    ).replace(/\/+$/, '');
    const customEndpoint =
      configService.get<string>('R2_ENDPOINT')?.trim() || '';

    const endpoint =
      customEndpoint ||
      (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');

    if (endpoint && accessKeyId && secretAccessKey && this.bucket) {
      this.client = new S3Client({
        region: 'auto',
        endpoint,
        credentials: {
          accessKeyId,
          secretAccessKey,
        },
      });
    } else {
      this.client = null;
      this.logger.log(
        'Cloudflare R2 credentials not configured; R2 uploads disabled.',
      );
    }
  }

  isConfigured(): boolean {
    return this.client !== null;
  }

  private assertConfigured(): S3Client {
    if (!this.client) {
      throw new ServiceUnavailableException(
        'Cloudflare R2 storage is not configured on the server.',
      );
    }
    return this.client;
  }

  validateFileMeta(contentType: string, sizeBytes?: number): void {
    const normalized = contentType.toLowerCase().split(';')[0].trim();
    if (!ALLOWED_CONTENT_TYPES.has(normalized)) {
      throw new BadRequestException(
        `Unsupported file type: ${normalized}. Allowed: PNG, JPEG, WEBP, GIF, PDF, TXT, MD, ZIP, DOCX.`,
      );
    }
    if (typeof sizeBytes === 'number' && sizeBytes > R2_MAX_FILE_BYTES) {
      throw new BadRequestException('File exceeds the 10 MB size limit.');
    }
  }

  buildObjectKey(userId: string, filename: string): string {
    const base = filename
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/_{2,}/g, '_')
      .slice(-80);
    const safeName = base || 'file';
    const rand = Math.random().toString(36).slice(2, 8);
    return `attachments/${userId}/${Date.now()}-${rand}-${safeName}`;
  }

  getPublicUrl(key: string): string {
    if (this.publicUrl) {
      return `${this.publicUrl}/${key}`;
    }
    return '';
  }

  async createPresignedUploadUrl(input: {
    userId: string;
    filename: string;
    contentType: string;
    sizeBytes?: number;
  }): Promise<{
    uploadUrl: string;
    key: string;
    publicUrl: string;
    expiresInSeconds: number;
  }> {
    const client = this.assertConfigured();
    this.validateFileMeta(input.contentType, input.sizeBytes);

    const key = this.buildObjectKey(input.userId, input.filename);
    const expiresInSeconds = 300;
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: input.contentType,
    });

    const uploadUrl = await getSignedUrl(client, command, {
      expiresIn: expiresInSeconds,
    });

    const publicUrl =
      this.getPublicUrl(key) || (await this.createPresignedDownloadUrl(key));

    return { uploadUrl, key, publicUrl, expiresInSeconds };
  }

  async uploadBuffer(input: {
    userId: string;
    filename: string;
    contentType: string;
    buffer: Buffer;
  }): Promise<{ key: string; url: string; size: number; contentType: string }> {
    const client = this.assertConfigured();
    this.validateFileMeta(input.contentType, input.buffer.length);

    const key = this.buildObjectKey(input.userId, input.filename);
    await client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: input.buffer,
        ContentType: input.contentType,
      }),
    );

    const url =
      this.getPublicUrl(key) || (await this.createPresignedDownloadUrl(key));

    return {
      key,
      url,
      size: input.buffer.length,
      contentType: input.contentType,
    };
  }

  async createPresignedDownloadUrl(
    key: string,
    expiresInSeconds = 3600,
  ): Promise<string> {
    const client = this.assertConfigured();
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    return getSignedUrl(client, command, { expiresIn: expiresInSeconds });
  }

  async deleteObject(key: string): Promise<void> {
    const client = this.assertConfigured();
    await client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      }),
    );
  }
}
