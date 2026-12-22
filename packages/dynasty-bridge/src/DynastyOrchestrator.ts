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

import { EventEmitter } from 'node:events';
import type { FamilyOrchestrationMode } from '@yyc3/family-agents';
import type { EdictMessage, EdictEnvelope } from '@yyc3/dynasty-core';
import { DynastyMessageBus } from '@yyc3/dynasty-core';
import type { DynastyBusConfig } from '@yyc3/dynasty-core';

export interface OrchestratorConfig {
  mode: FamilyOrchestrationMode;
  busConfig: DynastyBusConfig;
  familyBusConfig: {
    maxQueueSize: number;
    retryPolicy: { maxRetries: number; backoffFactor: number };
  };
}

export interface ModeTransitionResult {
  from: FamilyOrchestrationMode;
  to: FamilyOrchestrationMode;
  timestamp: number;
  migratedTasks: number;
}

export interface OrchestratorStats {
  mode: FamilyOrchestrationMode;
  totalTasks: number;
  familyTasks: number;
  dynastyTasks: number;
  bridgeTasks: number;
  activeEdicts: number;
  uptime: number;
}

export interface TaskReceipt {
  id: string;
  source: 'family' | 'dynasty';
  target: 'family' | 'dynasty';
  mode: FamilyOrchestrationMode;
  status: 'queued' | 'dispatched' | 'completed' | 'failed';
  createdAt: number;
  completedAt?: number;
  result?: unknown;
}

export class DynastyOrchestrator extends EventEmitter {
  private mode: FamilyOrchestrationMode;
  private dynastyBus: DynastyMessageBus;
  private edictTracking: Map<string, EdictEnvelope> = new Map();
  private taskReceipts: Map<string, TaskReceipt> = new Map();
  private familyHandlerRegistered: boolean = false;
  private startedAt: number;

  constructor(config: OrchestratorConfig) {
    super();
    this.mode = config.mode;
    this.dynastyBus = new DynastyMessageBus(config.busConfig);
    this.startedAt = Date.now();
    this.setMaxListeners(50);
  }

  getMode(): FamilyOrchestrationMode {
    return this.mode;
  }

  getDynastyBus(): DynastyMessageBus {
    return this.dynastyBus;
  }

  async switchMode(newMode: FamilyOrchestrationMode): Promise<ModeTransitionResult> {
    const oldMode = this.mode;
    if (oldMode === newMode) {
      return { from: oldMode, to: newMode, timestamp: Date.now(), migratedTasks: 0 };
    }

    const pendingCount = this.getPendingTaskCount();

    this.mode = newMode;
    this.emit('mode:changed', { from: oldMode, to: newMode, timestamp: Date.now() });

    return {
      from: oldMode,
      to: newMode,
      timestamp: Date.now(),
      migratedTasks: pendingCount,
    };
  }

  async submitEdict(edict: EdictMessage): Promise<TaskReceipt> {
    const receiptId = `receipt-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    if (this.mode === 'family-only') {
      return this.handleFamilyOnlyEdict(receiptId, edict);
    }

    if (this.mode === 'dynasty-only') {
      return this.handleDynastyOnlyEdict(receiptId, edict);
    }

    return this.handleBridgeEdict(receiptId, edict);
  }

  private handleFamilyOnlyEdict(receiptId: string, edict: EdictMessage): TaskReceipt {
    const receipt: TaskReceipt = {
      id: receiptId,
      source: 'dynasty',
      target: 'family',
      mode: 'family-only',
      status: 'dispatched',
      createdAt: Date.now(),
    };

    this.taskReceipts.set(receiptId, receipt);
    this.emit('task:family-dispatch', { receiptId, edict });
    receipt.status = 'completed';
    receipt.completedAt = Date.now();
    receipt.result = {
      routed: 'family',
      note: 'Dynasty edict routed to Family in family-only mode',
    };

    return receipt;
  }

  private async handleDynastyOnlyEdict(
    receiptId: string,
    edict: EdictMessage,
  ): Promise<TaskReceipt> {
    const receipt: TaskReceipt = {
      id: receiptId,
      source: 'dynasty',
      target: 'dynasty',
      mode: 'dynasty-only',
      status: 'queued',
      createdAt: Date.now(),
    };

    this.taskReceipts.set(receiptId, receipt);

    try {
      await this.dynastyBus.publish(edict);
      receipt.status = 'dispatched';
      this.emit('task:dynasty-dispatch', { receiptId, edict });
    } catch (error) {
      receipt.status = 'failed';
      receipt.result = { error: error instanceof Error ? error.message : String(error) };
    }

    return receipt;
  }

  private async handleBridgeEdict(receiptId: string, edict: EdictMessage): Promise<TaskReceipt> {
    const receipt: TaskReceipt = {
      id: receiptId,
      source: 'dynasty',
      target: 'dynasty',
      mode: 'family+dynasty',
      status: 'queued',
      createdAt: Date.now(),
    };

    this.taskReceipts.set(receiptId, receipt);

    try {
      await this.dynastyBus.publish(edict);
      receipt.status = 'dispatched';
      this.emit('task:bridge-dispatch', { receiptId, edict, dualRouting: true });
    } catch (error) {
      receipt.status = 'failed';
      receipt.result = { error: error instanceof Error ? error.message : String(error) };
    }

    return receipt;
  }

  completeTask(receiptId: string, result: unknown): void {
    const receipt = this.taskReceipts.get(receiptId);
    if (receipt) {
      receipt.status = 'completed';
      receipt.completedAt = Date.now();
      receipt.result = result;
      this.emit('task:completed', { receiptId, result });
    }
  }

  failTask(receiptId: string, error: string): void {
    const receipt = this.taskReceipts.get(receiptId);
    if (receipt) {
      receipt.status = 'failed';
      receipt.completedAt = Date.now();
      receipt.result = { error };
      this.emit('task:failed', { receiptId, error });
    }
  }

  getReceipt(receiptId: string): TaskReceipt | undefined {
    return this.taskReceipts.get(receiptId);
  }

  getReceiptsByStatus(status: TaskReceipt['status']): TaskReceipt[] {
    return Array.from(this.taskReceipts.values()).filter((r) => r.status === status);
  }

  getStats(): OrchestratorStats {
    const receipts = Array.from(this.taskReceipts.values());
    return {
      mode: this.mode,
      totalTasks: receipts.length,
      familyTasks: receipts.filter((r) => r.target === 'family').length,
      dynastyTasks: receipts.filter((r) => r.target === 'dynasty').length,
      bridgeTasks: receipts.filter((r) => r.mode === 'family+dynasty').length,
      activeEdicts: this.edictTracking.size,
      uptime: Date.now() - this.startedAt,
    };
  }

  private getPendingTaskCount(): number {
    return Array.from(this.taskReceipts.values()).filter(
      (r) => r.status === 'queued' || r.status === 'dispatched',
    ).length;
  }

  isFamilyEnabled(): boolean {
    return this.mode === 'family-only' || this.mode === 'family+dynasty';
  }

  isDynastyEnabled(): boolean {
    return this.mode === 'dynasty-only' || this.mode === 'family+dynasty';
  }

  isBridgeActive(): boolean {
    return this.mode === 'family+dynasty';
  }
}
