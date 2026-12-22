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

export { FamilySkillRegistry } from './registry/FamilySkillRegistry.js';
export type {
  SkillRegistrationResult,
  SkillSearchQuery,
  SkillManifestEntry,
  SkillExportConfig,
} from './registry/FamilySkillRegistry.js';

export { defineSkill } from './registry/SkillManifest.js';
export type { SkillManifestConfig } from './registry/SkillManifest.js';

export { MCPSkillBridge } from './registry/MCPSkillBridge.js';
export type { MCPEndpoint, MCPToolCall, MCPToolResult } from './registry/MCPSkillBridge.js';

export {
  allSkills,
  nluSkills,
  orchestrationSkills,
  predictionSkills,
  recommendationSkills,
  analysisSkills,
  securitySkills,
  qualitySkills,
  creativeSkills,
  familyExclusiveSkills,
  dynastyExclusiveSkills,
  allExclusiveSkills,
} from './skills/index.js';

export {
  emotionDetectSkill,
  multiLangNluSkill,
  knowledgeGraphSkill,
  intentParseSkill,
  sentimentAnalysisSkill,
} from './skills/nlu/index.js';
export {
  taskRoutingSkill,
  delegationSkill,
  workflowOrchestratorSkill,
  conflictResolutionSkill,
  resourceOptimizationSkill,
  personnelManagementSkill,
} from './skills/orchestration/index.js';
export {
  lstmPredictionSkill,
  anomalyDetectionSkill,
  trendForecastSkill,
  probabilityEstimationSkill,
} from './skills/prediction/index.js';
export {
  coldStartSkill,
  personalizeRenderSkill,
  collaborativeFilterSkill,
  diversityRankingSkill,
} from './skills/recommendation/index.js';
export {
  deepAnalysisSkill,
  dataInsightSkill,
  comparativeAnalysisSkill,
  dataAnalysisSkill,
} from './skills/analysis/index.js';
export {
  autoRemediateSkill,
  threatResponseSkill,
  complianceCheckSkill,
  securityAuditSkill,
} from './skills/security/index.js';
export {
  goldenStandardsSkill,
  codeReviewSkill,
  testGenerationSkill,
  documentationSkill,
  pipelineSkill,
} from './skills/quality/index.js';
export {
  styleTransferSkill,
  creativeGenerationSkill,
  designSuggestionSkill,
} from './skills/creative/index.js';

export {
  intentEnrichmentSkill,
  dialogueContextSkill,
  causalReasoningSkill,
  knowledgeSynthesisSkill,
  seasonalForecastSkill,
  riskAssessmentSkill,
  userProfilingSkill,
  skillMatchingSkill,
  workflowComposerSkill,
  crisisResponseSkill,
  owaspScannerSkill,
  incidentTriageSkill,
  architectureReviewSkill,
  testStrategySkill,
  contentPolishSkill,
  multimodalComposeSkill,
} from './skills/exclusive/family/index.js';

// NVIDIA Skills
export { nimChatSkill, nemoGuardrailsSkill, rivaTTSSkill } from './skills/nvidia/index.js';
export type { NIMChatConfig, NIMChatResult } from './skills/nvidia/nim-chat.js';
export type { NeMoGuardrailConfig, NeMoGuardrailResult } from './skills/nvidia/nemo-guardrails.js';
export type { RIVATTSConfig, RIVATTSResult } from './skills/nvidia/riva-tts.js';

// NVIDIA Skills SDK 桥接 (3 层: 组件 → 技能 → 评估)
export {
  discoverComponents,
  discoverNVIDIASkills,
  getNVIDIAStats,
  getComponentsByMember,
  search,
  getSkillsByCategory,
  searchNVIDIASkills,
  verifySkill,
  getSkillDetail,
  isAvailable,
  hasRootCert,
} from './skills/nvidia/index.js';
export type { NVComponent, NVSkillCard, NVIDIAStats } from './skills/nvidia/index.js';
export { getMemberNVIDIASummary, NVIDIA_MEMBER_OVERVIEW } from './skills/nvidia/index.js';
export type { MemberNVSummary } from './skills/nvidia/index.js';

export {
  strategicPrioritySkill,
  requirementStructureSkill,
  planDraftingSkill,
  planReviewSkill,
  dispatchOptimizeSkill,
  dataAggregationSkill,
  docGenerationSkill,
  codeImplementSkill,
  vulnScanSkill,
  buildPipelineSkill,
  agentEvaluateSkill,
  healthCheckSkill,
} from './skills/exclusive/dynasty/index.js';
