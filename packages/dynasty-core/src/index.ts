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

export type {
  DynastyAgentID,
  DynastyTier,
  EdictType,
  EdictStatus,
  EdictUrgency,
  ReviewVerdict,
  HonorRarity,
  DynastyAgentRole,
  EdictMessage,
  EdictPayload,
  EdictContent,
  MemorialContent,
  MemorialSubtask,
  ReviewContent,
  DispatchContent,
  DispatchTask,
  ReportContent,
  RewardContent,
  EdictEnvelope,
  DynastyHonor,
} from './protocol/DynastyTypes.js';

export {
  DYNASTY_ROLES,
  DYNASTY_HONORS,
  EDICT_FLOW,
} from './protocol/DynastyTypes.js';

export {
  createEdictMessage,
  createEdict,
  createMemorial,
  createReview,
  createDispatch,
  createReport,
  createReward,
  edictToBuffer,
  bufferToEdict,
  getEdictId,
  getEdictUrgency,
} from './protocol/EdictMessage.js';

export type { DynastyAgentConfig } from './agents/DynastyBaseAgent.js';
export { DynastyBaseAgent } from './agents/DynastyBaseAgent.js';

export { EmperorAgent } from './agents/EmperorAgent.js';
export type { EmperorEdictResult } from './agents/EmperorAgent.js';

export { TaiziAgent } from './agents/TaiziAgent.js';
export type { TaiziClassification } from './agents/TaiziAgent.js';

export { ZhongshuAgent } from './agents/ZhongshuAgent.js';
export type { ExecutionPlan } from './agents/ZhongshuAgent.js';

export { MenxiaAgent } from './agents/MenxiaAgent.js';
export type { ReviewResult } from './agents/MenxiaAgent.js';

export { ShangshuAgent } from './agents/ShangshuAgent.js';
export type { DispatchResult } from './agents/ShangshuAgent.js';

export { HubuAgent } from './agents/HubuAgent.js';
export type { DataAnalysisResult } from './agents/HubuAgent.js';

export { LibuAgent } from './agents/LibuAgent.js';
export type { DocumentationOutput } from './agents/LibuAgent.js';

export { BingbuAgent } from './agents/BingbuAgent.js';
export type { CodeDevelopmentResult } from './agents/BingbuAgent.js';

export { XingbuAgent } from './agents/XingbuAgent.js';
export type { SecurityAuditResult } from './agents/XingbuAgent.js';

export { GongbuAgent } from './agents/GongbuAgent.js';
export type { CICDResult } from './agents/GongbuAgent.js';

export { LibuHRAgent } from './agents/LibuHRAgent.js';
export type { AgentRegistration, PersonnelAssessment } from './agents/LibuHRAgent.js';

export { ZaochaoAgent } from './agents/ZaochaoAgent.js';
export type { BroadcastMessage } from './agents/ZaochaoAgent.js';

export { HonorsRegistry } from './honors/HonorsRegistry.js';
export { HonorsSystem } from './honors/HonorsSystem.js';
export type { HonorGrant, HonorEligibility, AgentStats } from './honors/HonorsSystem.js';

export type { DynastyBusConfig, EdictHandler } from './bus/DynastyMessageBus.js';
export { DynastyMessageBus } from './bus/DynastyMessageBus.js';
