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
 * @file index.ts
 * @description NVIDIA Skills SDK 桥接
 *              3 层: 组件(32) → 技能(201) → 评估
 */

// 自定义实现
export { nimChatSkill } from './nim-chat.js';
export { nemoGuardrailsSkill } from './nemo-guardrails.js';
export { rivaTTSSkill } from './riva-tts.js';

// SDK 桥接 (组件层 + 技能层)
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
  COMPONENT_TO_MEMBER,
} from './nvidia-bridge.js';
export type {
  NVComponent,
  NVSkillCard,
  NVIDIAStats,
} from './nvidia-bridge.js';

// 家人映射
export { getMemberNVIDIASummary, NVIDIA_MEMBER_OVERVIEW } from './nvidia-member-map.js';
export type { MemberNVSummary } from './nvidia-member-map.js';
