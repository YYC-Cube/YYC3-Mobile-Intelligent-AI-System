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

import { BaseAgent } from '@yyc3/family-core';
import type { AgentConfig, AgentMessage, AgentResponse } from '@yyc3/family-core';
import {
  DYNASTY_ROLES,
} from '../protocol/DynastyTypes.js';
import type {
  DynastyAgentID,
  DynastyAgentRole,
  EdictMessage,
  DynastyHonor,
} from '../protocol/DynastyTypes.js';

export interface DynastyAgentConfig {
  agentId: DynastyAgentID;
  modelProvider?: string;
  llmEndpoint?: string;
}

export abstract class DynastyBaseAgent extends BaseAgent {
  public readonly dynastyId: DynastyAgentID;
  public readonly role: DynastyAgentRole;
  protected honors: DynastyHonor[] = [];
  protected taskCount: number = 0;
  protected rejectCount: number = 0;

  constructor(config: DynastyAgentConfig) {
    const role = DYNASTY_ROLES[config.agentId];
    const agentConfig: AgentConfig = {
      id: `dynasty-${config.agentId}`,
      name: role.name,
      description: `${role.title} — ${role.responsibilities.join(', ')}`,
      capabilities: [],
      policies: {
        maxConcurrentRequests: 10,
        rateLimit: 100,
        privacyLevel: 'medium',
        dataRetention: 86400,
      },
    };
    super(agentConfig);

    this.dynastyId = config.agentId;
    this.role = role;
  }

  protected setupCapabilities(): void {
    this.setupDynastyCapabilities();
  }

  protected setupCommandHandlers(): void {
    this.setupDynastyCommandHandlers();
  }

  protected abstract setupDynastyCapabilities(): void;

  protected abstract setupDynastyCommandHandlers(): void;

  abstract handleEdict(message: EdictMessage): Promise<EdictMessage | EdictMessage[]>;

  canSendTo(target: DynastyAgentID): boolean {
    return this.role.canSendTo.includes(target);
  }

  canReceiveFrom(source: DynastyAgentID): boolean {
    return this.role.canReceiveFrom.includes(source);
  }

  grantHonor(honor: DynastyHonor): void {
    this.honors.push(honor);
    this.emit('honor:granted', { agent: this.dynastyId, honor });
  }

  getHonors(): DynastyHonor[] {
    return [...this.honors];
  }

  incrementTaskCount(): void {
    this.taskCount++;
  }

  incrementRejectCount(): void {
    this.rejectCount++;
  }

  getTaskCount(): number {
    return this.taskCount;
  }

  getRejectCount(): number {
    return this.rejectCount;
  }

  async handleMessage(message: AgentMessage): Promise<AgentResponse> {
    const startTime = Date.now();
    try {
      const edict = message.payload as EdictMessage;
      const result = await this.handleEdict(edict);
      this.incrementTaskCount();
      return {
        success: true,
        data: result,
        executionTime: Date.now() - startTime,
        timestamp: Date.now(),
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'DYNASTY_AGENT_ERROR',
          message: `${this.role.name} 处理失败: ${error}`,
        },
        executionTime: Date.now() - startTime,
        timestamp: Date.now(),
      };
    }
  }
}
