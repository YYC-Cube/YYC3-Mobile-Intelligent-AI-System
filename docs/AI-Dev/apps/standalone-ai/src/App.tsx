import React, { useState } from "react";
import { WelcomePage, AIAssistantHub, storage, StorageKeys } from "@yyc3/shell";
import { Brain, Cpu, Activity } from "lucide-react";
// inline component;

const AI_CMDS = [
  { id: "ai-analyze",    label: "AI 智能分析",          systemId: "ai", icon: Brain, action: () => {} },
  { id: "ai-models",     label: "管理模型提供商",        systemId: "ai", icon: Cpu, action: () => {} },
  { id: "ai-diagnosis",  label: "运行 AI 诊断",          systemId: "ai", icon: Activity, action: () => {} },
];
const SYSTEM_CARDS = [{ id: "ai", name: "AI 智能", description: "决策/模型/诊断", icon: Brain, color: "#AA55FF", path: "/ai" }];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(!storage.shell.get(StorageKeys.SHELL_WELCOME_DISMISSED, false));
  if (showWelcome) return <WelcomePage systems={SYSTEM_CARDS} mode="modal" onNavigate={() => setShowWelcome(false)} />;
  return (
    <div>
      <AIAssistantHub systemId="ai" title="AI 智能" accentColor="#AA55FF" commands={AI_CMDS} extraPrompts={[
        { id: "ap1", name: "模型专家", prompt: "你是大模型专家，请分析当前部署并给出优化建议。", category: "模型" },
      ]} />
      <div />
    </div>
  );
}