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

import { describe, it, expect } from 'vitest';
import { DynastyOrchestrator } from '../src/DynastyOrchestrator.js';
import { DynastyFamilyBridge } from '../src/DynastyFamilyBridge.js';
import { UnifiedTaskManager } from '../src/UnifiedTaskManager.js';
import type { OrchestratorConfig } from '../src/DynastyOrchestrator.js';
import type { EdictMessage } from '@yyc3/dynasty-core';
import { createEdict, createEdictMessage } from '@yyc3/dynasty-core';
import type { FamilyMemberId } from '@yyc3/family-agents';

function makeOrchestratorConfig(mode: 'family-only' | 'dynasty-only' | 'family+dynasty'): OrchestratorConfig {
  return {
    mode,
    busConfig: { maxQueueSize: 100, retryPolicy: { maxRetries: 3, backoffFactor: 2 } },
    familyBusConfig: { maxQueueSize: 100, retryPolicy: { maxRetries: 3, backoffFactor: 2 } },
  };
}

describe('Phase 5 — 双架构 Bridge', () => {

  describe('DynastyOrchestrator', () => {
    it('should initialize with correct mode', () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      expect(orch.getMode()).toBe('family-only');
    });

    it('should switch between all 3 modes', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));

      const r1 = await orch.switchMode('dynasty-only');
      expect(r1.from).toBe('family-only');
      expect(r1.to).toBe('dynasty-only');
      expect(orch.getMode()).toBe('dynasty-only');

      const r2 = await orch.switchMode('family+dynasty');
      expect(r2.from).toBe('dynasty-only');
      expect(r2.to).toBe('family+dynasty');
      expect(orch.getMode()).toBe('family+dynasty');
    });

    it('should emit mode:changed event', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      let eventFired = false;
      orch.on('mode:changed', () => { eventFired = true; });
      await orch.switchMode('dynasty-only');
      expect(eventFired).toBe(true);
    });

    it('should return no-op when switching to same mode', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      const result = await orch.switchMode('family-only');
      expect(result.migratedTasks).toBe(0);
      expect(result.from).toBe(result.to);
    });

    it('should report correct mode flags', () => {
      const familyOnly = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      expect(familyOnly.isFamilyEnabled()).toBe(true);
      expect(familyOnly.isDynastyEnabled()).toBe(false);
      expect(familyOnly.isBridgeActive()).toBe(false);

      const dynastyOnly = new DynastyOrchestrator(makeOrchestratorConfig('dynasty-only'));
      expect(dynastyOnly.isFamilyEnabled()).toBe(false);
      expect(dynastyOnly.isDynastyEnabled()).toBe(true);
      expect(dynastyOnly.isBridgeActive()).toBe(false);

      const bridge = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      expect(bridge.isFamilyEnabled()).toBe(true);
      expect(bridge.isDynastyEnabled()).toBe(true);
      expect(bridge.isBridgeActive()).toBe(true);
    });
  });

  describe('family-only mode', () => {
    it('should route dynasty edicts to family', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      const edict = createEdict('分析数据安全');
      const receipt = await orch.submitEdict(edict);

      expect(receipt.mode).toBe('family-only');
      expect(receipt.source).toBe('dynasty');
      expect(receipt.target).toBe('family');
      expect(receipt.status).toBe('completed');
    });

    it('should emit task:family-dispatch event', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      let dispatched = false;
      orch.on('task:family-dispatch', () => { dispatched = true; });
      await orch.submitEdict(createEdict('测试任务'));
      expect(dispatched).toBe(true);
    });

    it('should track stats correctly', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      await orch.submitEdict(createEdict('任务1'));
      await orch.submitEdict(createEdict('任务2'));

      const stats = orch.getStats();
      expect(stats.mode).toBe('family-only');
      expect(stats.familyTasks).toBe(2);
      expect(stats.dynastyTasks).toBe(0);
    });
  });

  describe('dynasty-only mode', () => {
    it('should route edicts through dynasty bus', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('dynasty-only'));
      const edict = createEdict('修复安全漏洞');
      const receipt = await orch.submitEdict(edict);

      expect(receipt.mode).toBe('dynasty-only');
      expect(receipt.source).toBe('dynasty');
      expect(receipt.target).toBe('dynasty');
      expect(receipt.status).toBe('dispatched');
    });

    it('should track dynasty tasks in stats', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('dynasty-only'));
      await orch.submitEdict(createEdict('任务1'));
      await orch.submitEdict(createEdict('任务2'));

      const stats = orch.getStats();
      expect(stats.dynastyTasks).toBe(2);
      expect(stats.familyTasks).toBe(0);
    });
  });

  describe('family+dynasty bridge mode', () => {
    it('should route edicts through both architectures', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      const edict = createEdict('部署新功能');
      const receipt = await orch.submitEdict(edict);

      expect(receipt.mode).toBe('family+dynasty');
      expect(receipt.status).toBe('dispatched');
    });

    it('should track bridge tasks', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      await orch.submitEdict(createEdict('任务1'));

      const stats = orch.getStats();
      expect(stats.bridgeTasks).toBe(1);
    });

    it('should emit bridge-dispatch event', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      let bridgeFired = false;
      orch.on('task:bridge-dispatch', () => { bridgeFired = true; });
      await orch.submitEdict(createEdict('测试桥接'));
      expect(bridgeFired).toBe(true);
    });
  });

  describe('DynastyFamilyBridge', () => {
    it('should map Dynasty agents to Family members', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      expect(bridge.mapDynastyToFamily('hubu')).toBe('thinker');
      expect(bridge.mapDynastyToFamily('xingbu')).toBe('guardian');
      expect(bridge.mapDynastyToFamily('libu')).toBe('grandmaster');
      expect(bridge.mapDynastyToFamily('gongbu')).toBe('grandmaster');
    });

    it('should map Family members to Dynasty agents', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      expect(bridge.mapFamilyToDynasty('thinker')).toBe('hubu');
      expect(bridge.mapFamilyToDynasty('guardian')).toBe('xingbu');
      expect(bridge.mapFamilyToDynasty('tianshu')).toBe('shangshu');
    });

    it('should dispatch tasks from Dynasty to Family', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      const result = bridge.dispatchToFamily(
        'edict-001',
        'shangshu',
        { id: 'task-1', assignee: 'hubu', description: '数据分析', priority: 'high' },
      );

      expect(result.status).toBe('success');
      expect(result.dispatchedTo).toBe('thinker');
      expect(result.dynastySource).toBe('shangshu');
    });

    it('should handle dispatch to unmapped agent', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      const result = bridge.dispatchToFamily(
        'edict-002',
        'shangshu',
        { id: 'task-2', assignee: 'zaochao' as any, description: '未知任务', priority: 'low' },
      );

      expect(result.status).toBe('success');
    });

    it('should report results from Family to Dynasty', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      const result = bridge.reportToDynasty('edict-001', 'thinker', {
        status: 'success',
        result: { analysis: 'complete' },
        taskId: 'task-1',
      });

      expect(result.familySource).toBe('thinker');
      expect(result.dynastyTarget).toBe('hubu');
      expect(result.report.status).toBe('success');
    });

    it('should track dispatch and report logs', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      bridge.dispatchToFamily('e1', 'shangshu', { id: 't1', assignee: 'hubu', description: '分析', priority: 'medium' });
      bridge.reportToDynasty('e1', 'thinker', { status: 'success', result: {}, taskId: 't1' });

      expect(bridge.getDispatchLog().length).toBe(1);
      expect(bridge.getReportLog().length).toBe(1);
    });

    it('should provide bridge stats', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      bridge.dispatchToFamily('e1', 'shangshu', { id: 't1', assignee: 'hubu', description: '分析', priority: 'medium' });
      bridge.dispatchToFamily('e2', 'shangshu', { id: 't2', assignee: 'xingbu', description: '审计', priority: 'high' });

      const stats = bridge.getStats();
      expect(stats.totalDispatches).toBe(2);
      expect(stats.successfulDispatches).toBe(2);
      expect(stats.mappings).toBe(8);
      expect(stats.mode).toBe('family+dynasty');
    });

    it('should support custom mappings', () => {
      const customMappings = [
        { familyMember: 'thinker' as FamilyMemberId, dynastyAgent: 'hubu' as const, skillCategories: ['analysis'] },
      ];
      const bridge = new DynastyFamilyBridge('family+dynasty', customMappings);

      expect(bridge.getMapping('thinker')).toBeDefined();
      expect(bridge.getMapping('guardian')).toBeUndefined();
    });

    it('should allow adding and removing mappings', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');

      bridge.addMapping({ familyMember: 'prophet', dynastyAgent: 'libu', skillCategories: ['prediction'] });
      expect(bridge.getMapping('prophet')).toBeDefined();

      bridge.removeMapping('prophet');
      expect(bridge.getMapping('prophet')).toBeUndefined();
    });

    it('should change mode', () => {
      const bridge = new DynastyFamilyBridge('family-only');
      expect(bridge.getMode()).toBe('family-only');
      bridge.setMode('family+dynasty');
      expect(bridge.getMode()).toBe('family+dynasty');
    });
  });

  describe('UnifiedTaskManager', () => {
    it('should create unified tasks', () => {
      const mgr = new UnifiedTaskManager();
      const task = mgr.createTask({ description: '双架构任务' });

      expect(task.id).toBeTruthy();
      expect(task.status).toBe('pending');
      expect(task.description).toBe('双架构任务');
    });

    it('should assign tasks to architectures', () => {
      const mgr = new UnifiedTaskManager();
      const task = mgr.createTask({ description: '任务' });

      mgr.assignToArchitecture(task.id, 'family', 'thinker');
      mgr.assignToArchitecture(task.id, 'dynasty', 'hubu');

      const updated = mgr.getTask(task.id);
      expect(updated?.assignedTo.length).toBe(2);
    });

    it('should track task lifecycle', () => {
      const mgr = new UnifiedTaskManager();
      const task = mgr.createTask({ description: '生命周期' });

      mgr.startTask(task.id);
      expect(mgr.getTask(task.id)?.status).toBe('in_progress');

      mgr.completeTask(task.id, { result: 'done' });
      expect(mgr.getTask(task.id)?.status).toBe('completed');
      expect(mgr.getTask(task.id)?.result).toEqual({ result: 'done' });
    });

    it('should handle task failure', () => {
      const mgr = new UnifiedTaskManager();
      const task = mgr.createTask({ description: '失败任务' });

      mgr.failTask(task.id, 'Something went wrong');
      expect(mgr.getTask(task.id)?.status).toBe('failed');
    });

    it('should provide stats', () => {
      const mgr = new UnifiedTaskManager();
      const t1 = mgr.createTask({ description: '任务1' });
      const t2 = mgr.createTask({ description: '任务2' });

      mgr.assignToArchitecture(t1.id, 'family', 'thinker');
      mgr.assignToArchitecture(t2.id, 'dynasty', 'hubu');
      mgr.assignToArchitecture(t2.id, 'family', 'guardian');
      mgr.completeTask(t1.id, {});

      const stats = mgr.getStats();
      expect(stats.total).toBe(2);
      expect(stats.completed).toBe(1);
      expect(stats.familyTasks).toBe(2);
      expect(stats.dynastyTasks).toBe(1);
      expect(stats.dualTasks).toBe(1);
    });

    it('should filter tasks by status', () => {
      const mgr = new UnifiedTaskManager();
      mgr.createTask({ description: '任务1' });
      const t2 = mgr.createTask({ description: '任务2' });
      mgr.completeTask(t2.id, {});

      expect(mgr.getTasksByStatus('pending').length).toBe(1);
      expect(mgr.getTasksByStatus('completed').length).toBe(1);
    });

    it('should filter tasks by architecture', () => {
      const mgr = new UnifiedTaskManager();
      const t1 = mgr.createTask({ description: 'Family' });
      const t2 = mgr.createTask({ description: 'Dynasty' });

      mgr.assignToArchitecture(t1.id, 'family', 'thinker');
      mgr.assignToArchitecture(t2.id, 'dynasty', 'hubu');

      expect(mgr.getTasksByArchitecture('family').length).toBe(1);
      expect(mgr.getTasksByArchitecture('dynasty').length).toBe(1);
    });
  });

  describe('E2E: 尚书省派发到 Family Agent 并回奏', () => {
    it('should dispatch from Shangshu to Family thinker and report back', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');
      const taskMgr = new UnifiedTaskManager();

      const edictId = 'edict-e2e-001';
      const dispatchTask = { id: 'task-e2e-1', assignee: 'hubu' as const, description: '数据分析任务', priority: 'high' as const };

      const task = taskMgr.createTask({
        description: dispatchTask.description,
        priority: 'high',
        source: 'dynasty',
        assignedTo: [{ architecture: 'dynasty', id: 'shangshu' }],
      });

      const dispatch = bridge.dispatchToFamily(edictId, 'shangshu', dispatchTask);
      expect(dispatch.status).toBe('success');
      expect(dispatch.dispatchedTo).toBe('thinker');

      taskMgr.assignToArchitecture(task.id, 'family', 'thinker');
      taskMgr.startTask(task.id);

      const familyResult = { analysis: 'Data shows upward trend', confidence: 0.92 };
      taskMgr.completeTask(task.id, familyResult);

      const report = bridge.reportToDynasty(edictId, 'thinker', {
        status: 'success',
        result: familyResult,
        taskId: dispatchTask.id,
      });

      expect(report.report.status).toBe('success');
      expect(report.familySource).toBe('thinker');
      expect(report.dynastyTarget).toBe('hubu');
      expect(taskMgr.getTask(task.id)?.status).toBe('completed');
    });

    it('should handle full bridge flow with multiple agents', () => {
      const bridge = new DynastyFamilyBridge('family+dynasty');
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));

      const dispatches = [
        { id: 't1', assignee: 'hubu' as const, description: '数据分析', priority: 'high' as const },
        { id: 't2', assignee: 'xingbu' as const, description: '安全审计', priority: 'high' as const },
        { id: 't3', assignee: 'libu' as const, description: '文档生成', priority: 'medium' as const },
      ];

      const results = dispatches.map(task =>
        bridge.dispatchToFamily('edict-multi', 'shangshu', task),
      );

      expect(results.every(r => r.status === 'success')).toBe(true);
      expect(results[0].dispatchedTo).toBe('thinker');
      expect(results[1].dispatchedTo).toBe('guardian');
      expect(results[2].dispatchedTo).toBe('grandmaster');

      const stats = bridge.getStats();
      expect(stats.totalDispatches).toBe(3);
      expect(stats.successfulDispatches).toBe(3);
    });
  });

  describe('Mode switching during active tasks', () => {
    it('should switch mode and track migrated tasks', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));

      await orch.submitEdict(createEdict('任务1'));
      await orch.submitEdict(createEdict('任务2'));

      const transition = await orch.switchMode('family+dynasty');
      expect(transition.from).toBe('family-only');
      expect(transition.to).toBe('family+dynasty');
      expect(transition.migratedTasks).toBe(0);

      expect(orch.getMode()).toBe('family+dynasty');
    });

    it('should allow task completion after mode switch', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      const receipt = await orch.submitEdict(createEdict('任务'));

      await orch.switchMode('dynasty-only');

      orch.completeTask(receipt.id, { result: 'done' });
      expect(orch.getReceipt(receipt.id)?.status).toBe('completed');
    });
  });

  describe('Orchestrator + Bridge integration', () => {
    it('should work together in family+dynasty mode', async () => {
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      const bridge = new DynastyFamilyBridge('family+dynasty');

      const edict = createEdict('分析系统安全状态');
      const receipt = await orch.submitEdict(edict);

      expect(receipt.mode).toBe('family+dynasty');

      const dispatch = bridge.dispatchToFamily(
        edict.payload.edict_id ?? 'edict-001',
        'shangshu',
        { id: 'task-1', assignee: 'xingbu', description: '安全审计', priority: 'high' },
      );

      expect(dispatch.status).toBe('success');
      expect(dispatch.dispatchedTo).toBe('guardian');

      const report = bridge.reportToDynasty(
        edict.payload.edict_id ?? 'edict-001',
        'guardian',
        { status: 'success', result: { threats: 0 }, taskId: 'task-1' },
      );

      expect(report.report.status).toBe('success');

      orch.completeTask(receipt.id, report.report);
      expect(orch.getReceipt(receipt.id)?.status).toBe('completed');
    });
  });
});
