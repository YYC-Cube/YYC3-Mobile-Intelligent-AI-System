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

import { EventEmitter } from 'eventemitter3';
import type { FamilyOrchestrationMode } from '@yyc3/family-agents';
import type {
  DynastyOrchestrator,
  OrchestratorStats,
  TaskReceipt,
} from '@yyc3/dynasty-bridge';
import type {
  DynastyFamilyBridge,
  BridgeStats,
  BridgeMapping,
} from '@yyc3/dynasty-bridge';

export interface DynastyDashboardState {
  mode: FamilyOrchestrationMode;
  orchestratorStats: OrchestratorStats | null;
  bridgeStats: BridgeStats | null;
  recentTasks: TaskReceipt[];
  mappings: BridgeMapping[];
  isBridgeActive: boolean;
  officialsOnline: number;
}

export class DynastyDashboardBinding extends EventEmitter {
  private orchestrator: DynastyOrchestrator | null = null;
  private bridge: DynastyFamilyBridge | null = null;
  private state: DynastyDashboardState;

  constructor() {
    super();
    this.state = {
      mode: 'family-only',
      orchestratorStats: null,
      bridgeStats: null,
      recentTasks: [],
      mappings: [],
      isBridgeActive: false,
      officialsOnline: 0,
    };
  }

  connect(orchestrator: DynastyOrchestrator, bridge?: DynastyFamilyBridge): void {
    this.orchestrator = orchestrator;
    this.bridge = bridge ?? null;

    this.syncState();

    orchestrator.on('mode:changed', () => {
      this.syncState();
      this.emit('state:change', this.getState());
    });

    orchestrator.on('task:completed', () => {
      this.syncState();
      this.emit('state:change', this.getState());
    });

    orchestrator.on('task:failed', () => {
      this.syncState();
      this.emit('state:change', this.getState());
    });

    if (bridge) {
      bridge.on('bridge:mode-changed', () => {
        this.syncState();
        this.emit('state:change', this.getState());
      });

      bridge.on('dispatch:to-family', () => {
        this.syncState();
        this.emit('state:change', this.getState());
      });
    }

    this.emit('connected');
    this.emit('state:change', this.getState());
  }

  disconnect(): void {
    this.orchestrator = null;
    this.bridge = null;
    this.state = {
      mode: 'family-only',
      orchestratorStats: null,
      bridgeStats: null,
      recentTasks: [],
      mappings: [],
      isBridgeActive: false,
      officialsOnline: 0,
    };
    this.emit('disconnected');
    this.emit('state:change', this.getState());
  }

  getState(): DynastyDashboardState {
    return { ...this.state };
  }

  getMode(): FamilyOrchestrationMode {
    return this.state.mode;
  }

  getOrchestratorStats(): OrchestratorStats | null {
    return this.state.orchestratorStats;
  }

  getBridgeStats(): BridgeStats | null {
    return this.state.bridgeStats;
  }

  getRecentTasks(): TaskReceipt[] {
    return [...this.state.recentTasks];
  }

  getMappings(): BridgeMapping[] {
    return [...this.state.mappings];
  }

  onStateChange(callback: (state: DynastyDashboardState) => void): () => void {
    this.on('state:change', callback);
    return () => this.off('state:change', callback);
  }

  private syncState(): void {
    if (this.orchestrator) {
      const stats = this.orchestrator.getStats();
      this.state.mode = stats.mode;
      this.state.orchestratorStats = stats;
      this.state.isBridgeActive = this.orchestrator.isBridgeActive();
      this.state.recentTasks = [
        ...this.orchestrator.getReceiptsByStatus('completed'),
        ...this.orchestrator.getReceiptsByStatus('dispatched'),
        ...this.orchestrator.getReceiptsByStatus('queued'),
      ].slice(-20);

      this.state.officialsOnline = this.calculateOfficialsOnline(stats);
    }

    if (this.bridge) {
      this.state.bridgeStats = this.bridge.getStats();
      this.state.mappings = this.bridge.getAllMappings();
    }
  }

  private calculateOfficialsOnline(stats: OrchestratorStats): number {
    if (stats.mode === 'family-only') return 0;
    if (stats.mode === 'dynasty-only') return 6;
    return 8;
  }

  destroy(): void {
    this.disconnect();
    this.removeAllListeners();
  }
}
