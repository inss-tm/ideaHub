import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { CloudinaryService } from './cloudinary.service';
import { R2_MAX_FILE_BYTES, R2StorageService } from './r2-storage.service';

describe('R2StorageService', () => {
  it('reports unconfigured when R2 env vars are missing', () => {
    const config = new ConfigService({});
    const service = new R2StorageService(config);
    assert.equal(service.isConfigured(), false);
  });

  it('builds scoped object keys and validates file metadata', () => {
    const config = new ConfigService({
      R2_ACCOUNT_ID: 'acct-123',
      R2_ACCESS_KEY_ID: 'key-123',
      R2_SECRET_ACCESS_KEY: 'secret-123',
      R2_BUCKET_NAME: 'ideahub-bucket',
      R2_PUBLIC_URL: 'https://cdn.example.com/',
    });
    const service = new R2StorageService(config);
    assert.equal(service.isConfigured(), true);

    const key = service.buildObjectKey('user-1', 'my design mockup!.png');
    assert.ok(key.startsWith('attachments/user-1/'));
    assert.ok(key.endsWith('my_design_mockup_.png'));
    assert.equal(
      service.getPublicUrl(key),
      `https://cdn.example.com/${key}`,
    );

    assert.doesNotThrow(() =>
      service.validateFileMeta('application/pdf', 1024),
    );
    assert.throws(() =>
      service.validateFileMeta('application/x-msdownload', 1024),
    );
    assert.throws(() =>
      service.validateFileMeta('image/png', R2_MAX_FILE_BYTES + 1),
    );
  });
});

describe('CloudinaryService', () => {
  it('reports unconfigured when Cloudinary env vars are missing', () => {
    const config = new ConfigService({});
    const service = new CloudinaryService(config);
    assert.equal(service.isConfigured(), false);
  });

  it('generates signed avatar upload params when configured', () => {
    const config = new ConfigService({
      CLOUDINARY_CLOUD_NAME: 'demo-cloud',
      CLOUDINARY_API_KEY: '123456',
      CLOUDINARY_API_SECRET: 'super-secret',
      CLOUDINARY_AVATAR_FOLDER: 'ideahub/avatars',
    });
    const service = new CloudinaryService(config);
    assert.equal(service.isConfigured(), true);

    const signed = service.createSignedAvatarUploadParams('user-42');
    assert.equal(signed.cloudName, 'demo-cloud');
    assert.equal(signed.apiKey, '123456');
    assert.equal(signed.folder, 'ideahub/avatars');
    assert.equal(signed.publicId, 'avatar_user-42');
    assert.ok(signed.signature.length > 10);

    assert.doesNotThrow(() => service.validateAvatarFile('image/webp', 1024));
    assert.throws(() => service.validateAvatarFile('application/pdf', 1024));
  });
});
