import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RealtimeGateway, WorkspaceState } from './realtime.gateway';
import { RedisCacheService } from '../cache/redis-cache.service';

describe('RealtimeGateway', () => {
  it('persists workspace updates to Redis cache and restores on join', async () => {
    const store = new Map<string, WorkspaceState>();
    const mockCache = {
      get: async <T>(key: string) => (store.get(key) as T) ?? null,
      set: async (key: string, value: WorkspaceState) => {
        store.set(key, value);
      },
    } as unknown as RedisCacheService;

    const emitted: Array<{ target: string; event: string; payload: unknown }> = [];
    const gateway = new RealtimeGateway(
      new JwtService({}),
      new ConfigService({}),
      mockCache,
    );
    gateway.server = {
      to: (target: string) => ({
        emit: (event: string, payload: unknown) => {
          emitted.push({ target, event, payload });
        },
      }),
    } as unknown as RealtimeGateway['server'];

    const clientEvents: Array<{ event: string; payload: unknown }> = [];
    const client = {
      id: 'sock-1',
      join: () => undefined,
      leave: () => undefined,
      emit: (event: string, payload: unknown) => {
        clientEvents.push({ event, payload });
      },
      to: (target: string) => ({
        emit: (event: string, payload: unknown) => {
          emitted.push({ target, event, payload });
        },
      }),
    } as unknown as Parameters<RealtimeGateway['handleWorkspaceJoin']>[0];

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
      ?.payload as WorkspaceState;
    assert.equal(joinedState.notes, 'Shared architecture notes');
    assert.equal(joinedState.tasks.length, 1);
  });
});
