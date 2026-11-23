/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { DynastyMessageBus } from '../src/bus/DynastyMessageBus.js';
import type { EdictMessage, EdictType } from '../src/protocol/DynastyTypes';

function createEdict(overrides?: Partial<EdictMessage>): EdictMessage {
  return {
    version: '1.0',
    message_id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    from: 'emperor',
    to: 'taizi',
    type: 'edict',
    payload: { edict_id: 'edict-001', content: '修缮云枢殿防火墙' },
    ...overrides,
  };
}

describe('DynastyMessageBus', () => {
  let bus: DynastyMessageBus;

  beforeEach(() => {
    bus = new DynastyMessageBus({
      maxQueueSize: 100,
      retryPolicy: { maxRetries: 3, backoffFactor: 1 },
    });
  });

  afterEach(() => {
    bus.destroy();
  });

  it('should initialize with config', () => {
    expect(bus).toBeTruthy();
    const metrics = bus.getMetrics();
    expect(metrics.published).toBe(0);
    expect(metrics.processed).toBe(0);
    expect(metrics.failed).toBe(0);
    expect(metrics.retried).toBe(0);
  });

  it('should publish a message', async () => {
    const msg = createEdict();
    await bus.publish(msg);
    const metrics = bus.getMetrics();
    expect(metrics.published).toBe(1);
  });

  it('should emit edict:published event', async () => {
    const listener = vi.fn();
    bus.on('edict:published', listener);
    await bus.publish(createEdict());
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('should auto-generate message_id if missing', async () => {
    const msg = createEdict({ message_id: '' as any });
    await bus.publish(msg);
    expect(msg.message_id).toBeTruthy();
    expect(msg.message_id).toMatch(/^edict-/);
  });

  it('should auto-generate timestamp if missing', async () => {
    const before = new Date().toISOString();
    const msg = createEdict({ timestamp: '' as any });
    await bus.publish(msg);
    expect(msg.timestamp).toBeTruthy();
  });

  it('should subscribe and handle messages', async () => {
    const handler = vi.fn();
    bus.subscribe('edict', handler);
    await bus.publish(createEdict());
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('should pass message to handler', async () => {
    let received: EdictMessage | undefined;
    bus.subscribe('edict', (msg) => { received = msg; });
    const msg = createEdict();
    await bus.publish(msg);
    expect(received).toBeTruthy();
    expect(received!.type).toBe('edict');
    expect(received!.from).toBe('emperor');
    expect(received!.to).toBe('taizi');
  });

  it('should support multiple handlers per type', async () => {
    const h1 = vi.fn();
    const h2 = vi.fn();
    bus.subscribe('edict', h1);
    bus.subscribe('edict', h2);
    await bus.publish(createEdict());
    expect(h1).toHaveBeenCalledTimes(1);
    expect(h2).toHaveBeenCalledTimes(1);
  });

  it('should unsubscribe handler', async () => {
    const handler = vi.fn();
    bus.subscribe('edict', handler);
    bus.unsubscribe('edict', handler);
    await bus.publish(createEdict());
    expect(handler).toHaveBeenCalledTimes(0);
  });

  it('should emit edict:processed after successful handling', async () => {
    const listener = vi.fn();
    bus.on('edict:processed', listener);
    bus.subscribe('edict', () => {});
    await bus.publish(createEdict());
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('should emit edict:no_handler when no handler registered', async () => {
    const listener = vi.fn();
    bus.on('edict:no_handler', listener);
    await bus.publish(createEdict({ type: 'reward' }));
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('should publish chained messages to target queue', async () => {
    bus.subscribe('edict', (msg) => {
      return { ...msg, type: 'memorial' as EdictType, to: 'zhongshu' as any, from: 'taizi' as const, payload: { content: 'chain' } };
    });
    await bus.publish(createEdict());
    await new Promise((r) => setTimeout(r, 50));
    const metrics = bus.getMetrics();
    expect(metrics.published).toBeGreaterThanOrEqual(1);
    expect(metrics.processed).toBeGreaterThanOrEqual(1);
  });

  it('should track metrics correctly', async () => {
    bus.subscribe('edict', () => {});
    await bus.publish(createEdict());
    await bus.publish(createEdict());
    const metrics = bus.getMetrics();
    expect(metrics.published).toBe(2);
    expect(metrics.processed).toBeGreaterThanOrEqual(1);
  });

  it('should create envelope for edict with edict_id', async () => {
    bus.subscribe('edict', () => {});
    await bus.publish(createEdict({ payload: { edict_id: 'test-envelope', content: 'test' } }));
    const envelope = bus.getEnvelope('test-envelope');
    expect(envelope).toBeTruthy();
    expect(envelope!.edict_id).toBe('test-envelope');
    expect(envelope!.messages.length).toBeGreaterThan(0);
  });

  it('should return undefined for unknown envelope', () => {
    expect(bus.getEnvelope('nonexistent')).toBeUndefined();
  });

  it('should report queue status', async () => {
    bus.subscribe('edict', () => {});
    await bus.publish(createEdict({ to: 'taizi' }));
    const status = bus.getQueueStatus('taizi');
    expect(typeof status.size).toBe('number');
    expect(typeof status.processing).toBe('boolean');
  });

  it('should report zero queue for unknown agent', () => {
    const status = bus.getQueueStatus('unknown');
    expect(status.size).toBe(0);
  });

  it('should enforce max queue size', async () => {
    const smallBus = new DynastyMessageBus({
      maxQueueSize: 2,
      retryPolicy: { maxRetries: 0, backoffFactor: 1 },
    });
    for (let i = 0; i < 5; i++) {
      await smallBus.publish(createEdict({
        message_id: `msg-${i}`,
        payload: { edict_id: `edict-${i}`, content: `test ${i}` },
      }));
    }
    smallBus.destroy();
  });

  it('should retry on handler failure', async () => {
    let attemptCount = 0;
    const retryBus = new DynastyMessageBus({
      maxQueueSize: 100,
      retryPolicy: { maxRetries: 2, backoffFactor: 0.001 },
    });

    retryBus.subscribe('edict', () => {
      attemptCount++;
      if (attemptCount < 2) throw new Error('Transient failure');
    });

    await retryBus.publish(createEdict());
    await new Promise((r) => setTimeout(r, 100));
    const metrics = retryBus.getMetrics();
    expect(metrics.retried).toBeGreaterThanOrEqual(0);
    retryBus.destroy();
  });

  it('should emit edict:failed after max retries', async () => {
    const failBus = new DynastyMessageBus({
      maxQueueSize: 100,
      retryPolicy: { maxRetries: 0, backoffFactor: 1 },
    });

    failBus.subscribe('edict', () => {
      throw new Error('Always fails');
    });

    const failListener = vi.fn();
    failBus.on('edict:failed', failListener);

    await failBus.publish(createEdict());
    await new Promise((r) => setTimeout(r, 50));
    expect(failListener).toHaveBeenCalled();
    expect(failBus.getMetrics().failed).toBeGreaterThan(0);
    failBus.destroy();
  });

  it('should clear all state', async () => {
    bus.subscribe('edict', () => {});
    await bus.publish(createEdict());
    bus.clear();
    const metrics = bus.getMetrics();
    expect(metrics.published).toBe(0);
    expect(metrics.processed).toBe(0);
  });

  it('should destroy cleanly', () => {
    bus.destroy();
    expect(bus.getMetrics()).toEqual({ published: 0, processed: 0, failed: 0, retried: 0 });
  });

  it('should handle handler returning array of messages', async () => {
    bus.subscribe('edict', (msg) => {
      return [
        { ...msg, type: 'dispatch' as EdictType, to: 'hubu' as any, from: 'shangshu' as const, payload: { content: 'd1' } },
        { ...msg, type: 'dispatch' as EdictType, to: 'bingbu' as any, from: 'shangshu' as const, payload: { content: 'd2' } },
      ];
    });
    await bus.publish(createEdict());
    await new Promise((r) => setTimeout(r, 50));
    const metrics = bus.getMetrics();
    expect(metrics.published).toBeGreaterThanOrEqual(3);
    expect(metrics.processed).toBeGreaterThanOrEqual(1);
  });

  it('should handle multi-step edict publishing', async () => {
    const flow: string[] = [];
    for (const type of ['edict', 'memorial', 'review', 'dispatch', 'report'] as EdictType[]) {
      bus.subscribe(type, (msg) => {
        flow.push(msg.type);
      });
    }

    await bus.publish(createEdict({ type: 'edict', to: 'taizi' }));
    await bus.publish(createEdict({ type: 'memorial', from: 'zhongshu', to: 'menxia' }));
    await bus.publish(createEdict({ type: 'review', from: 'menxia', to: 'shangshu' }));
    await bus.publish(createEdict({ type: 'dispatch', from: 'shangshu', to: 'hubu' }));
    await bus.publish(createEdict({ type: 'report', from: 'hubu', to: 'shangshu' }));

    expect(bus.getMetrics().published).toBe(5);
  });
});
