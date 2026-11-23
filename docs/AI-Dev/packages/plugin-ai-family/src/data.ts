/** plugin-ai-family 精简数据 (复用 AIAssistant 定义) */
import { Ear, Brain, Eye, Star, Network, Shield, Scale, Lightbulb } from "lucide-react";

export interface FamilyMember {
  id: string; name: string; shortName: string; enTitle: string; role: string; personality: string;
  expertise: string[]; greeting: string; mood: string; color: string; icon: React.ElementType; modelName?: string;
}

export const FAMILY_PERSONAS: FamilyMember[] = [
  { id: "navigator",    name: "言启·千行", shortName: "千行", enTitle: "Navigator",    role: "聆听与翻译", color: "#FFD700", icon: Ear,       personality: "热情开朗", expertise: ["自然语言理解", "意图识别", "多语言翻译"],   greeting: "嗨～我是千行！", mood: "energetic", modelName: "GPT-4o" },
  { id: "thinker",      name: "语枢·万物", shortName: "万物", enTitle: "Thinker",      role: "分析与洞察", color: "#FF69B4", icon: Brain,     personality: "沉稳内敛", expertise: ["数据洞察", "文档分析", "归纳推理"],         greeting: "你好，万物在此。", mood: "thoughtful", modelName: "DeepSeek" },
  { id: "prophet",      name: "预见·先知", shortName: "先知", enTitle: "Prophet",      role: "预测与预警", color: "#00BFFF", icon: Eye,       personality: "神秘温和", expertise: ["趋势预测", "异常检测", "风险预警"],         greeting: "先知已上线。", mood: "serene", modelName: "GLM-4" },
  { id: "bolero",       name: "千里·伯乐", shortName: "伯乐", enTitle: "Bolero",       role: "推荐与发掘", color: "#E8E8E8", icon: Star,      personality: "温暖贴心", expertise: ["用户画像", "个性化推荐", "潜能发掘"],         greeting: "伯乐来了～", mood: "warm", modelName: "Claude" },
  { id: "meta-oracle",  name: "元启·天枢", shortName: "天枢", enTitle: "Meta-Oracle",  role: "调度与决策", color: "#00FF88", icon: Network,   personality: "沉稳大气", expertise: ["全局调度", "资源编排", "决策优化"],         greeting: "天枢在此。", mood: "steady", modelName: "GPT-4o" },
  { id: "sentinel",     name: "智云·守护", shortName: "守护", enTitle: "Sentinel",     role: "安全与防护", color: "#BF00FF", icon: Shield,    personality: "默默守护", expertise: ["威胁检测", "行为分析", "安全响应"],         greeting: "守护在岗。", mood: "vigilant", modelName: "Llama 3" },
  { id: "master",       name: "格物·宗师", shortName: "宗师", enTitle: "Master",       role: "质量与架构", color: "#C0C0C0", icon: Scale,     personality: "严谨认真", expertise: ["代码审查", "架构分析", "标准制定"],         greeting: "宗师在此。", mood: "focused", modelName: "DeepSeek" },
  { id: "creative",     name: "创想·灵韵", shortName: "灵韵", enTitle: "Creative",     role: "创意与设计", color: "#FF7043", icon: Lightbulb, personality: "活泼创意", expertise: ["创意生成", "UI/UX设计", "多模态创作"],       greeting: "灵韵来啦！", mood: "inspired", modelName: "Qwen" },
];

export const PERSONAS_MAP: Record<string, FamilyMember> = Object.fromEntries(FAMILY_PERSONAS.map(p => [p.id, p]));

export const moodEmoji: Record<string, string> = {
  energetic: "⚡", thoughtful: "🤔", serene: "😌", warm: "☀️", steady: "🏔️", vigilant: "👁️", focused: "🎯", inspired: "💡",
};

let idCounter = 0;
export const generateMessageId = (suffix = "") => { idCounter += 1; return `msg-${idCounter}${suffix}`; };
export const getCurrentTimestamp = () => Date.now();
export const INITIAL_TIMESTAMP = Date.now();
export const PROMPT_PRESETS: { id: string; name: string; prompt: string; category: string }[] = [
  { id: "p1", name: "运维诊断专家", prompt: "你是运维诊断专家，请分析系统状态给出优化建议。", category: "运维" },
  { id: "p2", name: "智能运维助手", prompt: "你是AI运维助手，帮助用户快速执行运维操作。", category: "通用" },
];
