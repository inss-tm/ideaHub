"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveJwtSecret = resolveJwtSecret;
const DEV_FALLBACK_JWT_SECRET = 'dev-ideahub-secret';
const PLACEHOLDER_JWT_SECRET = 'replace-with-a-long-random-secret-in-production';
function resolveJwtSecret(configService) {
    const secret = configService.get('JWT_SECRET')?.trim();
    const isProd = configService.get('NODE_ENV') === 'production';
    if (secret && secret !== PLACEHOLDER_JWT_SECRET) {
        return secret;
    }
    if (isProd) {
        throw new Error('JWT_SECRET must be set to a strong secret in production.');
    }
    return DEV_FALLBACK_JWT_SECRET;
}
//# sourceMappingURL=jwt.config.js.map