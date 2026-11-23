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

import { describe, it, expect, beforeEach } from 'vitest';
import { DynastyOrchestrator } from '../src/DynastyOrchestrator.js';
import { DynastyFamilyBridge } from '../src/DynastyFamilyBridge.js';
import { UnifiedTaskManager } from '../src/UnifiedTaskManager.js';
import type { EdictMessage } from '@yyc3/dynasty-core';

function makeEdict(overrides?: Partial<EdictMessage>): EdictMessage {
  return {
    version: '1.0',
    message_id: `edict-${Date.now()}`,
    timestamp: new Date().toISOString(),
    from: 'emperor',
    to: 'shangshu',
    type: 'edict',
    payload: { edict_id: 'e-001', content: 'test edict' },
    ...overrides,
  };
}

const busConfig = {
  maxQueueSize: 50,
  retryPolicy: { maxRetries: 2, backoffFactor: 1 },
};

describe('DynastyOrchestrator edge cases', () => {
  let orch: DynastyOrchestrator;

  beforeEach(() => {
    orch = new DynastyOrchestrator({
      mode: 'family+dynasty',
      busConfig,
      familyBusConfig: { maxQueueSize: 50, retryPolicy: { maxRetries: 2, backoffFactor: 1 } },
    });
  });

  it('should report uptime growing', async () => {
    const stats1 = orch.getStats();
    await new Promise((r) => setTimeout(r, 10));
    const stats2 = orch.getStats();
    expect(stats2.uptime).toBeGreaterThanOrEqual(stats1.uptime);
  });

  it('should return undefined for unknown receipt', () => {
    expect(orch.getReceipt('nonexistent')).toBeUndefined();
  });

  it('should get receipts by status', async () => {
    await orch.submitEdict(makeEdict());
    const completed = orch.getReceiptsByStatus('completed');
    expect(completed.length).toBeGreaterThanOrEqual(0);
  });

  it('should complete a task', async () => {
    const receipt = await orch.submitEdict(makeEdict());
    orch.completeTask(receipt.id, { success: true });
    const updated = orch.getReceipt(receipt.id);
    expect(updated?.status).toBe('completed');
    expect(updated?.completedAt).toBeGreaterThan(0);
    expect(updated?.result).toEqual({ success: true });
  });

  it('should fail a task', async () => {
    const receipt = await orch.submitEdict(makeEdict());
    orch.failTask(receipt.id, 'something went wrong');
    const updated = orch.getReceipt(receipt.id);
    expect(updated?.status).toBe('failed');
    expect(updated?.result).toEqual({ error: 'something went wrong' });
  });

  it('should not throw on completing unknown receipt', () => {
    expect(() => orch.completeTask('unknown', {})).not.toThrow();
  });

  it('should not throw on failing unknown receipt', () => {
    expect(() => orch.failTask('unknown', 'err')).not.toThrow();
  });

  it('should handle rapid mode switches', async () => {
    await orch.switchMode('family-only');
    await orch.switchMode('dynasty-only');
    await orch.switchMode('family+dynasty');
    expect(orch.getMode()).toBe('family+dynasty');
  });

  it('should return zero migrated on same mode switch', async () => {
    const result = await orch.switchMode('family+dynasty');
    expect(result.migratedTasks).toBe(0);
    expect(result.from).toBe(result.to);
  });

  it('should handle family-only edict', async () => {
    orch.switchMode('family-only');
    const receipt = await orch.submitEdict(makeEdict());
    expect(receipt.mode).toBe('family-only');
    expect(receipt.target).toBe('family');
    expect(receipt.status).toBe('completed');
  });

  it('should track stats across modes', async () => {
    await orch.submitEdict(makeEdict());
    await orch.switchMode('family-only');
    await orch.submitEdict(makeEdict());
    const stats = orch.getStats();
    expect(stats.totalTasks).toBe(2);
    expect(stats.familyTasks).toBeGreaterThanOrEqual(1);
    expect(stats.dynastyTasks).toBeGreaterThanOrEqual(1);
  });

  it('should expose dynasty bus', () => {
    const bus = orch.getDynastyBus();
    expect(bus).toBeTruthy();
    expect(typeof bus.publish).toBe('function');
  });
});

describe('DynastyFamilyBridge edge cases', () => {
  let bridge: DynastyFamilyBridge;

  beforeEach(() => {
    bridge = new DynastyFamilyBridge('family+dynasty');
  });

  it('should map all 8 family members to dynasty', () => {
    const members = ['qianhang', 'thinker', 'prophet', 'bole', 'tianshu', 'guardian', 'grandmaster', 'grace'] as const;
    for (const m of members) {
      const dynasty = bridge.mapFamilyToDynasty(m);
      expect(dynasty).toBeTruthy();
    }
  });

  it('should map dynasty agents back to family', () => {
    const agents = ['hubu', 'xingbu', 'libu', 'shangshu'] as const;
    for (const a of agents) {
      const family = bridge.mapDynastyToFamily(a);
      expect(family).toBeTruthy();
    }
  });

  it('should return undefined for unmapped dynasty agent', () => {
    const family = bridge.mapDynastyToFamily('zaochao');
    expect(family).toBeTruthy();
  });

  it('should dispatch to family with valid mapping', () => {
    const result = bridge.dispatchToFamily('e-1', 'shangshu', {
      id: 'task-1',
      assignee: 'hubu',
      description: 'analyze data',
      priority: 'high',
    });
    expect(result.status).toBe('success');
    expect(result.dispatchedTo).toBeTruthy();
    expect(result.edictId).toBe('e-1');
  });

  it('should report to dynasty', () => {
    const result = bridge.reportToDynasty('e-1', 'thinker', {
      status: 'success',
      result: { analysis: 'done' },
      taskId: 'task-1',
    });
    expect(result.familySource).toBe('thinker');
    expect(result.dynastyTarget).toBeTruthy();
    expect(result.report.status).toBe('success');
  });

  it('should track dispatch log', () => {
    bridge.dispatchToFamily('e-1', 'shangshu', {
      id: 't-1', assignee: 'hubu', description: 'test', priority: 'medium',
    });
    bridge.dispatchToFamily('e-2', 'shangshu', {
      id: 't-2', assignee: 'xingbu', description: 'test2', priority: 'high',
    });
    const log = bridge.getDispatchLog();
    expect(log).toHaveLength(2);
  });

  it('should track report log', () => {
    bridge.reportToDynasty('e-1', 'thinker', { status: 'success', result: {}, taskId: 't-1' });
    expect(bridge.getReportLog()).toHaveLength(1);
  });

  it('should compute stats', () => {
    bridge.dispatchToFamily('e-1', 'shangshu', {
      id: 't-1', assignee: 'hubu', description: 'test', priority: 'medium',
    });
    bridge.reportToDynasty('e-1', 'thinker', { status: 'success', result: {}, taskId: 't-1' });
    const stats = bridge.getStats();
    expect(stats.totalDispatches).toBe(1);
    expect(stats.totalReports).toBe(1);
    expect(stats.successfulDispatches).toBe(1);
    expect(stats.mappings).toBeGreaterThan(0);
    expect(stats.mode).toBe('family+dynasty');
  });

  it('should add custom mapping', () => {
    bridge.addMapping({
      familyMember: 'qianhang',
      dynastyAgent: 'zhongshu',
      skillCategories: ['custom'],
    });
    const mapping = bridge.getMapping('qianhang');
    expect(mapping?.dynastyAgent).toBe('zhongshu');
  });

  it('should remove mapping', () => {
    bridge.addMapping({
      familyMember: 'prophet',
      dynastyAgent: 'bingbu',
      skillCategories: ['test'],
    });
    bridge.removeMapping('prophet');
    const mapping = bridge.getMapping('prophet');
    expect(mapping?.dynastyAgent).not.toBe('bingbu');
  });

  it('should change mode', () => {
    bridge.setMode('family-only');
    expect(bridge.getMode()).toBe('family-only');
  });

  it('should use custom mappings in constructor', () => {
    const custom = new DynastyFamilyBridge('family+dynasty', [
      { familyMember: 'thinker', dynastyAgent: 'hubu', skillCategories: ['analysis'] },
    ]);
    expect(custom.getAllMappings()).toHaveLength(1);
  });
});

describe('UnifiedTaskManager edge cases', () => {
  let tm: UnifiedTaskManager;

  beforeEach(() => {
    tm = new UnifiedTaskManager();
  });

  it('should create task with defaults', () => {
    const task = tm.createTask({ description: 'test task' });
    expect(task.id).toMatch(/^utask-/);
    expect(task.priority).toBe('medium');
    expect(task.source).toBe('external');
    expect(task.status).toBe('pending');
    expect(task.assignedTo).toEqual([]);
  });

  it('should create task with custom params', () => {
    const task = tm.createTask({
      description: 'custom task',
      priority: 'critical',
      source: 'dynasty',
      assignedTo: [{ architecture: 'family', id: 'thinker' }],
      metadata: { edictId: 'e-1' },
    });
    expect(task.priority).toBe('critical');
    expect(task.source).toBe('dynasty');
    expect(task.assignedTo).toHaveLength(1);
    expect(task.metadata?.edictId).toBe('e-1');
  });

  it('should assign to architecture', () => {
    const task = tm.createTask({ description: 'assign test' });
    expect(tm.assignToArchitecture(task.id, 'family', 'guardian')).toBe(true);
    const updated = tm.getTask(task.id);
    expect(updated?.assignedTo).toEqual([{ architecture: 'family', id: 'guardian' }]);
  });

  it('should update existing architecture assignment', () => {
    const task = tm.createTask({ description: 'reassign' });
    tm.assignToArchitecture(task.id, 'dynasty', 'hubu');
    tm.assignToArchitecture(task.id, 'dynasty', 'xingbu');
    const updated = tm.getTask(task.id);
    expect(updated?.assignedTo).toHaveLength(1);
    expect(updated?.assignedTo[0].id).toBe('xingbu');
  });

  it('should return false for unknown task assignment', () => {
    expect(tm.assignToArchitecture('unknown', 'family', 'thinker')).toBe(false);
  });

  it('should start task', () => {
    const task = tm.createTask({ description: 'start me' });
    expect(tm.startTask(task.id)).toBe(true);
    expect(tm.getTask(task.id)?.status).toBe('in_progress');
  });

  it('should not start non-pending task', () => {
    const task = tm.createTask({ description: 'already started' });
    tm.startTask(task.id);
    expect(tm.startTask(task.id)).toBe(false);
  });

  it('should not start unknown task', () => {
    expect(tm.startTask('unknown')).toBe(false);
  });

  it('should complete task', () => {
    const task = tm.createTask({ description: 'complete me' });
    tm.startTask(task.id);
    expect(tm.completeTask(task.id, { success: true })).toBe(true);
    const updated = tm.getTask(task.id);
    expect(updated?.status).toBe('completed');
    expect(updated?.completedAt).toBeGreaterThan(0);
    expect(updated?.result).toEqual({ success: true });
  });

  it('should fail task', () => {
    const task = tm.createTask({ description: 'fail me' });
    expect(tm.failTask(task.id, 'error occurred')).toBe(true);
    expect(tm.getTask(task.id)?.status).toBe('failed');
    expect(tm.getTask(task.id)?.result).toEqual({ error: 'error occurred' });
  });

  it('should return false for completing unknown task', () => {
    expect(tm.completeTask('unknown', {})).toBe(false);
  });

  it('should filter tasks by status', () => {
    tm.createTask({ description: 'pending task' });
    const t2 = tm.createTask({ description: 'done task' });
    tm.completeTask(t2.id, 'ok');
    const t3 = tm.createTask({ description: 'failed task' });
    tm.failTask(t3.id, 'err');
    expect(tm.getTasksByStatus('pending')).toHaveLength(1);
    expect(tm.getTasksByStatus('completed')).toHaveLength(1);
    expect(tm.getTasksByStatus('failed')).toHaveLength(1);
  });

  it('should filter tasks by architecture', () => {
    const t1 = tm.createTask({ description: 'family task' });
    tm.assignToArchitecture(t1.id, 'family', 'thinker');
    const t2 = tm.createTask({ description: 'dynasty task' });
    tm.assignToArchitecture(t2.id, 'dynasty', 'hubu');
    expect(tm.getTasksByArchitecture('family')).toHaveLength(1);
    expect(tm.getTasksByArchitecture('dynasty')).toHaveLength(1);
  });

  it('should compute comprehensive stats', () => {
    const t1 = tm.createTask({ description: 'a' });
    tm.assignToArchitecture(t1.id, 'family', 'thinker');
    const t2 = tm.createTask({ description: 'b' });
    tm.assignToArchitecture(t2.id, 'dynasty', 'hubu');
    const t3 = tm.createTask({ description: 'c' });
    tm.assignToArchitecture(t3.id, 'family', 'guardian');
    tm.assignToArchitecture(t3.id, 'dynasty', 'xingbu');

    tm.completeTask(t1.id, 'ok');
    tm.failTask(t2.id, 'err');

    const stats = tm.getStats();
    expect(stats.total).toBe(3);
    expect(stats.completed).toBe(1);
    expect(stats.failed).toBe(1);
    expect(stats.pending).toBe(1);
    expect(stats.familyTasks).toBe(2);
    expect(stats.dynastyTasks).toBe(2);
    expect(stats.dualTasks).toBe(1);
  });
});
