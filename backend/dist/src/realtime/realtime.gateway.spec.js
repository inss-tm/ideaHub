"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert/strict");
const node_test_1 = require("node:test");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const realtime_gateway_1 = require("./realtime.gateway");
(0, node_test_1.describe)('RealtimeGateway', () => {
    (0, node_test_1.it)('persists workspace updates to Redis cache and restores on join', async () => {
        const store = new Map();
        const mockCache = {
            get: async (key) => store.get(key) ?? null,
            set: async (key, value) => {
                store.set(key, value);
            },
        };
        const emitted = [];
        const gateway = new realtime_gateway_1.RealtimeGateway(new jwt_1.JwtService({}), new config_1.ConfigService({}), mockCache);
        gateway.server = {
            to: (target) => ({
                emit: (event, payload) => {
                    emitted.push({ target, event, payload });
                },
            }),
        };
        const clientEvents = [];
        const client = {
            id: 'sock-1',
            join: () => undefined,
            leave: () => undefined,
            emit: (event, payload) => {
                clientEvents.push({ event, payload });
            },
            to: (target) => ({
                emit: (event, payload) => {
                    emitted.push({ target, event, payload });
                },
            }),
        };
        await gateway.handleWorkspaceUpdate(client, {
            ideaId: 'idea-42',
            notes: 'Shared architecture notes',
            tasks: [{ id: 't1', text: 'Draft RFC', done: false, author: 'alice' }],
            username: 'alice',
        });
        assert.ok(store.has('workspace:state:idea-42'));
        assert.equal(emitted[0]?.event, 'workspace:state');
        await gateway.handleWorkspaceJoin(client, {
            ideaId: 'idea-42',
            username: 'bob',
        });
        const joinedState = clientEvents.find((e) => e.event === 'workspace:state')
            ?.payload;
        assert.equal(joinedState.notes, 'Shared architecture notes');
        assert.equal(joinedState.tasks.length, 1);
    });
});
//# sourceMappingURL=realtime.gateway.spec.js.map