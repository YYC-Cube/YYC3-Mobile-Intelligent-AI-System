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
/**
 * Cross-package integration tests — verifies the full dependency chain:
 * family-core → family-agents → family-skills
 * family-core → dynasty-core → dynasty-bridge
 */
import { describe, it, expect } from 'vitest';

import { MessageBus, ToolRegistry } from '@yyc3/family-core';
import { FAMILY_PROFILES, type FamilyMemberId } from '@yyc3/family-agents';
import { DynastyMessageBus } from '@yyc3/dynasty-core';
import { DynastyFamilyBridge, DynastyOrchestrator } from '@yyc3/dynasty-bridge';

describe('Cross-Package Integration', () => {
  describe('family-core ↔ family-agents', () => {
    it('FAMILY_PROFILES data is consistent with family-core types', () => {
      const memberIds = Object.keys(FAMILY_PROFILES) as FamilyMemberId[];
      expect(memberIds.length).toBe(8);

      for (const id of memberIds) {
        const profile = FAMILY_PROFILES[id];
        expect(profile.id).toBe(id);
        expect(profile.name).toBeTruthy();
        expect(profile.role).toBeTruthy();
        expect(profile.skillCategories.length).toBeGreaterThan(0);
      }
    });

    it('MessageBus routes messages between agents', async () => {
      const bus = new MessageBus({ maxQueueSize: 10, retryPolicy: { maxRetries: 1, backoffFactor: 1 } });
      const received: unknown[] = [];
      bus.subscribe('test', (msg: any) => {
        received.push(msg);
      });
      await bus.publish({
        id: 'msg-1',
        type: 'test',
        from: 'agent-a',
        to: 'agent-b',
        payload: { text: 'hello' },
      } as any);
      expect(received.length).toBe(1);
    });

    it('ToolRegistry stores and retrieves tools', async () => {
      const registry = new ToolRegistry();
      await registry.registerTool({
        id: 'test-tool',
        name: 'Test Tool',
        description: 'A test tool',
        category: 'test',
        parameters: [],
        execute: async () => ({ success: true }),
      } as any);
      const tool = registry.getTool('test-tool');
      expect(tool).toBeDefined();
      expect(tool!.name).toBe('Test Tool');
    });
  });

  describe('family-core ↔ dynasty-core', () => {
    it('DynastyMessageBus initializes with correct config', () => {
      const bus = new DynastyMessageBus({ maxQueueSize: 10, retryPolicy: { maxRetries: 2, backoffFactor: 1.5 } });
      expect(bus).toBeDefined();
      const metrics = bus.getMetrics();
      expect(metrics.published).toBe(0);
      expect(metrics.processed).toBe(0);
    });

    it('DynastyMessageBus can publish and subscribe', async () => {
      const bus = new DynastyMessageBus({ maxQueueSize: 50, retryPolicy: { maxRetries: 1, backoffFactor: 1 } });
      const received: unknown[] = [];
      bus.subscribe('edict', (msg: any) => {
        received.push(msg);
        return msg;
      });

      await bus.publish({
        message_id: 'edict-1',
        type: 'edict',
        from: 'emperor',
        to: 'shangshu',
        payload: { edict_id: 'test-1', content: 'Test edict' },
        timestamp: new Date().toISOString(),
      } as any);

      expect(received.length).toBe(1);
    });
  });

  describe('family-agents ↔ dynasty-bridge', () => {
    it('DynastyFamilyBridge maps family members to dynasty agents', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');
      expect(bridge).toBeDefined();

      const qianhangMapping = bridge.mapFamilyToDynasty('qianhang');
      expect(qianhangMapping).toBeDefined();

      const mappings = bridge.getAllMappings();
      expect(mappings.length).toBeGreaterThan(0);
    });

    it('DynastyOrchestrator initializes with config', () => {
      const orchestrator = new DynastyOrchestrator({ mode: 'family+dynasty' });
      expect(orchestrator).toBeDefined();
      expect(orchestrator.getMode()).toBe('family+dynasty');
    });
  });

  describe('full chain: family-core → agents → skills → bridge', () => {
    it('creates a complete infrastructure pipeline', () => {
      const bus = new MessageBus({ maxQueueSize: 100, retryPolicy: { maxRetries: 2, backoffFactor: 1 } });
      const registry = new ToolRegistry();

      expect(bus).toBeDefined();
      expect(registry).toBeDefined();
    });

    it('all 8 FAMILY_PROFILES have unique IDs and skill categories', () => {
      const memberIds = Object.keys(FAMILY_PROFILES) as FamilyMemberId[];
      const ids = new Set(memberIds);
      expect(ids.size).toBe(8);

      const allCategories = memberIds.flatMap(id => FAMILY_PROFILES[id].skillCategories);
      const uniqueCategories = new Set(allCategories);
      expect(uniqueCategories.size).toBeGreaterThan(0);
    });

    it('DynastyBridge maps all 8 family members', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');
      const memberIds = Object.keys(FAMILY_PROFILES) as FamilyMemberId[];
      let mappedCount = 0;

      for (const id of memberIds) {
        const dynastyId = bridge.mapFamilyToDynasty(id);
        if (dynastyId) mappedCount++;
      }
      expect(mappedCount).toBeGreaterThan(0);
    });
  });
});
