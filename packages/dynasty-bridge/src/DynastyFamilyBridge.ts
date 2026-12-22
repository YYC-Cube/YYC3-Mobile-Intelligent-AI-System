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
import type { FamilyMemberId, FamilyOrchestrationMode } from '@yyc3/family-agents';
import type { DynastyAgentID, DispatchTask, ReportContent } from '@yyc3/dynasty-core';
import { createEdictMessage } from '@yyc3/dynasty-core';

export interface BridgeMapping {
  familyMember: FamilyMemberId;
  dynastyAgent: DynastyAgentID;
  skillCategories: string[];
}

export interface BridgeDispatchResult {
  bridgeId: string;
  edictId: string;
  dispatchedTo: FamilyMemberId;
  dynastySource: DynastyAgentID;
  status: 'success' | 'failed';
  timestamp: number;
}

export interface BridgeReportResult {
  bridgeId: string;
  edictId: string;
  familySource: FamilyMemberId;
  dynastyTarget: DynastyAgentID;
  report: ReportContent;
  timestamp: number;
}

export interface BridgeStats {
  totalDispatches: number;
  totalReports: number;
  successfulDispatches: number;
  failedDispatches: number;
  mappings: number;
  mode: FamilyOrchestrationMode;
}

const DEFAULT_MAPPINGS: BridgeMapping[] = [
  { familyMember: 'thinker', dynastyAgent: 'hubu', skillCategories: ['analysis'] },
  { familyMember: 'prophet', dynastyAgent: 'hubu', skillCategories: ['prediction'] },
  { familyMember: 'bole', dynastyAgent: 'hubu', skillCategories: ['recommendation'] },
  { familyMember: 'guardian', dynastyAgent: 'xingbu', skillCategories: ['security'] },
  { familyMember: 'grandmaster', dynastyAgent: 'libu', skillCategories: ['quality'] },
  { familyMember: 'grace', dynastyAgent: 'libu', skillCategories: ['creative'] },
  { familyMember: 'qianhang', dynastyAgent: 'libu', skillCategories: ['nlu'] },
  { familyMember: 'tianshu', dynastyAgent: 'shangshu', skillCategories: ['orchestration'] },
];

const DYNASTY_TO_FAMILY_MAP: Record<DynastyAgentID, FamilyMemberId> = {
  hubu: 'thinker',
  libu: 'grandmaster',
  bingbu: 'grace',
  xingbu: 'guardian',
  gongbu: 'grandmaster',
  libu_hr: 'tianshu',
  emperor: 'tianshu',
  taizi: 'qianhang',
  zhongshu: 'thinker',
  menxia: 'grandmaster',
  shangshu: 'tianshu',
  zaochao: 'tianshu',
};

const FAMILY_TO_DYNASTY_MAP: Record<FamilyMemberId, DynastyAgentID> = {
  qianhang: 'libu',
  thinker: 'hubu',
  prophet: 'hubu',
  bole: 'hubu',
  tianshu: 'shangshu',
  guardian: 'xingbu',
  grandmaster: 'libu',
  grace: 'libu',
};

export class DynastyFamilyBridge extends EventEmitter {
  private mappings: Map<FamilyMemberId, BridgeMapping> = new Map();
  private reverseMappings: Map<DynastyAgentID, FamilyMemberId> = new Map();
  private dispatchLog: BridgeDispatchResult[] = [];
  private reportLog: BridgeReportResult[] = [];
  private mode: FamilyOrchestrationMode;
  private bridgeCounter = 0;

  constructor(mode: FamilyOrchestrationMode = 'family+dynasty', customMappings?: BridgeMapping[]) {
    super();
    this.mode = mode;
    this.setMaxListeners(50);

    const mappingsToUse = customMappings ?? DEFAULT_MAPPINGS;
    for (const mapping of mappingsToUse) {
      this.mappings.set(mapping.familyMember, mapping);
      if (!this.reverseMappings.has(mapping.dynastyAgent)) {
        this.reverseMappings.set(mapping.dynastyAgent, mapping.familyMember);
      }
    }
  }

  getMode(): FamilyOrchestrationMode {
    return this.mode;
  }

  setMode(mode: FamilyOrchestrationMode): void {
    this.mode = mode;
    this.emit('bridge:mode-changed', { mode });
  }

  dispatchToFamily(
    edictId: string,
    dynastySource: DynastyAgentID,
    task: DispatchTask,
    edictPayload?: unknown,
  ): BridgeDispatchResult {
    const bridgeId = this.generateBridgeId();
    const familyMember = this.mapDynastyToFamily(task.assignee);

    if (!familyMember) {
      const result: BridgeDispatchResult = {
        bridgeId,
        edictId,
        dispatchedTo: 'tianshu' as FamilyMemberId,
        dynastySource,
        status: 'failed',
        timestamp: Date.now(),
      };
      this.dispatchLog.push(result);
      this.emit('dispatch:failed', {
        bridgeId,
        edictId,
        reason: `No Family mapping for Dynasty agent ${task.assignee}`,
      });
      return result;
    }

    const familyMessage = this.convertEdictToFamilyMessage(
      edictId,
      dynastySource,
      familyMember,
      task,
      edictPayload,
    );

    const result: BridgeDispatchResult = {
      bridgeId,
      edictId,
      dispatchedTo: familyMember,
      dynastySource,
      status: 'success',
      timestamp: Date.now(),
    };

    this.dispatchLog.push(result);
    this.emit('dispatch:to-family', { bridgeId, edictId, familyMessage, familyMember });

    return result;
  }

  reportToDynasty(
    edictId: string,
    familySource: FamilyMemberId,
    reportData: { status: 'success' | 'partial' | 'failed'; result: unknown; taskId: string },
  ): BridgeReportResult {
    const bridgeId = this.generateBridgeId();
    const dynastyTarget = this.mapFamilyToDynasty(familySource) ?? 'shangshu';

    const report: ReportContent = {
      edict_id: edictId,
      task_id: reportData.taskId,
      status: reportData.status,
      result: reportData.result,
      metrics: { executionTime: 0 },
    };

    const edictMessage = createEdictMessage(
      this.getDynastyIDForFamily(familySource),
      dynastyTarget,
      'report',
      { edict_id: edictId, content: report },
    );

    const result: BridgeReportResult = {
      bridgeId,
      edictId,
      familySource,
      dynastyTarget,
      report,
      timestamp: Date.now(),
    };

    this.reportLog.push(result);
    this.emit('report:to-dynasty', { bridgeId, edictId, edictMessage, dynastyTarget, report });

    return result;
  }

  mapDynastyToFamily(dynastyId: DynastyAgentID): FamilyMemberId | undefined {
    return this.reverseMappings.get(dynastyId) ?? DYNASTY_TO_FAMILY_MAP[dynastyId];
  }

  mapFamilyToDynasty(familyId: FamilyMemberId): DynastyAgentID | undefined {
    const mapping = this.mappings.get(familyId);
    return mapping?.dynastyAgent ?? FAMILY_TO_DYNASTY_MAP[familyId];
  }

  getMapping(familyMember: FamilyMemberId): BridgeMapping | undefined {
    return this.mappings.get(familyMember);
  }

  getAllMappings(): BridgeMapping[] {
    return Array.from(this.mappings.values());
  }

  addMapping(mapping: BridgeMapping): void {
    this.mappings.set(mapping.familyMember, mapping);
    this.reverseMappings.set(mapping.dynastyAgent, mapping.familyMember);
    this.emit('mapping:added', mapping);
  }

  removeMapping(familyMember: FamilyMemberId): void {
    const mapping = this.mappings.get(familyMember);
    if (mapping) {
      this.mappings.delete(familyMember);
      this.reverseMappings.delete(mapping.dynastyAgent);
      this.emit('mapping:removed', mapping);
    }
  }

  getStats(): BridgeStats {
    return {
      totalDispatches: this.dispatchLog.length,
      totalReports: this.reportLog.length,
      successfulDispatches: this.dispatchLog.filter((d) => d.status === 'success').length,
      failedDispatches: this.dispatchLog.filter((d) => d.status === 'failed').length,
      mappings: this.mappings.size,
      mode: this.mode,
    };
  }

  getDispatchLog(): BridgeDispatchResult[] {
    return [...this.dispatchLog];
  }

  getReportLog(): BridgeReportResult[] {
    return [...this.reportLog];
  }

  private convertEdictToFamilyMessage(
    edictId: string,
    dynastySource: DynastyAgentID,
    familyTarget: FamilyMemberId,
    task: DispatchTask,
    _payload?: unknown,
  ): Record<string, unknown> {
    return {
      type: 'TASK_DISPATCH',
      from: this.mapDynastyToFamily(dynastySource) ?? 'tianshu',
      to: familyTarget,
      payload: {
        taskId: task.id,
        description: task.description,
        assignedTo: [familyTarget],
        priority: task.priority,
      },
      edictId,
      bridgedAt: Date.now(),
    };
  }

  private getDynastyIDForFamily(familyId: FamilyMemberId): DynastyAgentID {
    return FAMILY_TO_DYNASTY_MAP[familyId] ?? 'shangshu';
  }

  private generateBridgeId(): string {
    this.bridgeCounter++;
    return `bridge-${Date.now()}-${this.bridgeCounter.toString(36)}`;
  }
}
