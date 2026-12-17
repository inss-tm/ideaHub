import { ConfigService } from '@nestjs/config';

const DEV_FALLBACK_JWT_SECRET = 'dev-ideahub-secret';
const PLACEHOLDER_JWT_SECRET = 'replace-with-a-long-random-secret-in-production';

/**
 * Resolves the JWT signing secret and fails fast in production if missing or placeholder.
 */
export function resolveJwtSecret(configService: ConfigService): string {
  const secret = configService.get<string>('JWT_SECRET')?.trim();
  const isProd = configService.get<string>('NODE_ENV') === 'production';

  if (secret && secret !== PLACEHOLDER_JWT_SECRET) {
    return secret;
  }

  if (isProd) {
    throw new Error(
      'JWT_SECRET must be set to a strong secret in production.',
    );
  }

  return DEV_FALLBACK_JWT_SECRET;
}
