import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { resolveJwtSecret } from './jwt.config';

describe('resolveJwtSecret', () => {
  it('returns configured JWT_SECRET when valid', () => {
    const config = new ConfigService({
      NODE_ENV: 'production',
      JWT_SECRET: 'super-strong-production-secret-12345',
    });
    assert.equal(resolveJwtSecret(config), 'super-strong-production-secret-12345');
  });

  it('throws in production when JWT_SECRET is missing or placeholder', () => {
    const missing = new ConfigService({ NODE_ENV: 'production' });
    assert.throws(() => resolveJwtSecret(missing), /JWT_SECRET must be set/);

    const placeholder = new ConfigService({
      NODE_ENV: 'production',
      JWT_SECRET: 'replace-with-a-long-random-secret-in-production',
    });
    assert.throws(() => resolveJwtSecret(placeholder), /JWT_SECRET must be set/);
  });

  it('falls back to dev secret outside production', () => {
    const dev = new ConfigService({ NODE_ENV: 'development' });
    assert.equal(resolveJwtSecret(dev), 'dev-ideahub-secret');
  });
});
