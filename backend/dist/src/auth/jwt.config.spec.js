"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const config_1 = require("@nestjs/config");
const jwt_config_1 = require("./jwt.config");
(0, node_test_1.describe)('resolveJwtSecret', () => {
    (0, node_test_1.it)('returns configured JWT_SECRET when valid', () => {
        const config = new config_1.ConfigService({
            NODE_ENV: 'production',
            JWT_SECRET: 'super-strong-production-secret-12345',
        });
        assert.equal((0, jwt_config_1.resolveJwtSecret)(config), 'super-strong-production-secret-12345');
    });
    (0, node_test_1.it)('throws in production when JWT_SECRET is missing or placeholder', () => {
        const missing = new config_1.ConfigService({ NODE_ENV: 'production' });
        assert.throws(() => (0, jwt_config_1.resolveJwtSecret)(missing), /JWT_SECRET must be set/);
        const placeholder = new config_1.ConfigService({
            NODE_ENV: 'production',
            JWT_SECRET: 'replace-with-a-long-random-secret-in-production',
        });
        assert.throws(() => (0, jwt_config_1.resolveJwtSecret)(placeholder), /JWT_SECRET must be set/);
    });
    (0, node_test_1.it)('falls back to dev secret outside production', () => {
        const dev = new config_1.ConfigService({ NODE_ENV: 'development' });
        assert.equal((0, jwt_config_1.resolveJwtSecret)(dev), 'dev-ideahub-secret');
    });
});
//# sourceMappingURL=jwt.config.spec.js.map