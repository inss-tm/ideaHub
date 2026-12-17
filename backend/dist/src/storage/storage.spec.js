"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const config_1 = require("@nestjs/config");
const cloudinary_service_1 = require("./cloudinary.service");
const r2_storage_service_1 = require("./r2-storage.service");
(0, node_test_1.describe)('R2StorageService', () => {
    (0, node_test_1.it)('reports unconfigured when R2 env vars are missing', () => {
        const config = new config_1.ConfigService({});
        const service = new r2_storage_service_1.R2StorageService(config);
        assert.equal(service.isConfigured(), false);
    });
    (0, node_test_1.it)('builds scoped object keys and validates file metadata', () => {
        const config = new config_1.ConfigService({
            R2_ACCOUNT_ID: 'acct-123',
            R2_ACCESS_KEY_ID: 'key-123',
            R2_SECRET_ACCESS_KEY: 'secret-123',
            R2_BUCKET_NAME: 'ideahub-bucket',
            R2_PUBLIC_URL: 'https://cdn.example.com/',
        });
        const service = new r2_storage_service_1.R2StorageService(config);
        assert.equal(service.isConfigured(), true);
        const key = service.buildObjectKey('user-1', 'my design mockup!.png');
        assert.ok(key.startsWith('attachments/user-1/'));
        assert.ok(key.endsWith('my_design_mockup_.png'));
        assert.equal(service.getPublicUrl(key), `https://cdn.example.com/${key}`);
        assert.doesNotThrow(() => service.validateFileMeta('application/pdf', 1024));
        assert.throws(() => service.validateFileMeta('application/x-msdownload', 1024));
        assert.throws(() => service.validateFileMeta('image/png', r2_storage_service_1.R2_MAX_FILE_BYTES + 1));
    });
});
(0, node_test_1.describe)('CloudinaryService', () => {
    (0, node_test_1.it)('reports unconfigured when Cloudinary env vars are missing', () => {
        const config = new config_1.ConfigService({});
        const service = new cloudinary_service_1.CloudinaryService(config);
        assert.equal(service.isConfigured(), false);
    });
    (0, node_test_1.it)('generates signed avatar upload params when configured', () => {
        const config = new config_1.ConfigService({
            CLOUDINARY_CLOUD_NAME: 'demo-cloud',
            CLOUDINARY_API_KEY: '123456',
            CLOUDINARY_API_SECRET: 'super-secret',
            CLOUDINARY_AVATAR_FOLDER: 'ideahub/avatars',
        });
        const service = new cloudinary_service_1.CloudinaryService(config);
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
//# sourceMappingURL=storage.spec.js.map