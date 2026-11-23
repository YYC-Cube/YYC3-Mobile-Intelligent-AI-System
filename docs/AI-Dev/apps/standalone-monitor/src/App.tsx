import React, { useState } from "react";
import { WelcomePage, AIAssistantHub, storage, StorageKeys } from "@yyc3/shell";
import { Activity, AlertTriangle, Eye, Bell, Cpu } from "lucide-react";

const CMDS = [
  { id: "m-status", label: "查看集群状态", systemId: "monitor", icon: Activity, action: () => {} },
  { id: "m-alerts", label: "查看告警列表", systemId: "monitor", icon: AlertTriangle, action: () => {} },
  { id: "m-patrol", label: "启动巡查模式", systemId: "monitor", icon: Eye, action: () => {} },
  { id: "m-rules",  label: "配置告警规则", systemId: "monitor", icon: Bell, action: () => {} },
];
const CARDS = [{ id: "monitor", name: "监控中心", description: "实时监控与告警", icon: Activity, color: "#00d4ff", path: "/monitor" }];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(!storage.shell.get(StorageKeys.SHELL_WELCOME_DISMISSED, false));
  if (showWelcome) return <WelcomePage systems={CARDS} mode="modal" onNavigate={() => setShowWelcome(false)} />;
  return (
    <div style={{ background: "linear-gradient(180deg, rgba(0,212,255,0.02) 0%, rgba(4,8,20,1) 40%)", minHeight:"100vh" }}>
      <AIAssistantHub systemId="monitor" title="监控中心" accentColor="#00d4ff" commands={CMDS} />
      <div className="p-6 text-center" style={{paddingTop:"10vh"}}>
        <Activity className="w-12 h-12 mx-auto mb-3" style={{color:"#00d4ff"}} />
        <h1 className="text-[#e0f0ff] text-xl font-bold">监控中心</h1>
        <p className="text-[rgba(0,212,255,0.3)] text-xs mt-1">7/8 节点在线 · QPS 3.8k · 延迟 48ms</p>
        <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto mt-6">
          {[{v:"7/8",l:"节点",c:"#00ff88"},{v:"3.8k",l:"QPS",c:"#00d4ff"},{v:"2",l:"告警",c:"#FFDD00"},{v:"48ms",l:"延迟",c:"#00d4ff"}].map(s=>
            <div key={s.l} className="p-3 rounded-xl" style={{background:"rgba(0,40,80,0.2)",border:"1px solid rgba(0,180,255,0.08)"}}>
              <p className="text-[#e0f0ff] text-lg font-bold" style={{color:s.c}}>{s.v}</p>
              <p className="text-[rgba(0,212,255,0.4)] text-xs">{s.l}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
