import React from 'react';
import { ShieldCheck, AlertTriangle, Zap, Volume2 } from 'lucide-react';

const HORSES = [
  { id: 1, ministry: '户部', status: 'normal' },
  { id: 2, ministry: '礼部', status: 'normal' },
  { id: 3, ministry: '吏部', status: 'warning' },
  { id: 4, ministry: '兵部', status: 'normal' },
  { id: 5, ministry: '刑部', status: 'normal' },
  { id: 6, ministry: '工部', status: 'error' },
];

export function RightSidebar() {
  return (
    <div className="w-[240px] flex flex-col space-y-6">
      
      {/* Global Status */}
      <div className="bg-imperial-panel border border-imperial-gray/30 rounded p-4">
        <h3 className="font-serif text-imperial-text mb-4 tracking-wider flex items-center">
          <ShieldCheck className="w-4 h-4 mr-2 text-imperial-green" />
          系统状态
        </h3>
        <div className="flex justify-between">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-imperial-green animate-pulse shadow-[0_0_8px_var(--color-imperial-green)] mb-1" />
            <span className="text-xs text-imperial-gray">正常</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-imperial-gold opacity-30 mb-1" />
            <span className="text-xs text-imperial-gray">降级</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-imperial-red opacity-30 mb-1" />
            <span className="text-xs text-imperial-gray">故障</span>
          </div>
        </div>
      </div>

      {/* Six Horses Chariot Widget */}
      <div className="bg-imperial-panel border border-imperial-gold/20 rounded p-4 relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none transition-transform group-hover:scale-110">
          <Zap className="w-32 h-32 text-imperial-gold" />
        </div>
        <h3 className="font-serif text-imperial-gold mb-3 tracking-widest text-sm">天子驾六 · 节点健康</h3>
        <div className="grid grid-cols-3 gap-2">
          {HORSES.map((horse) => (
            <div key={horse.id} className="flex flex-col items-center justify-center p-2 bg-black/20 rounded border border-white/5">
              <div className={`w-4 h-4 rounded-sm mb-1 ${
                horse.status === 'normal' ? 'bg-imperial-green shadow-[0_0_6px_var(--color-imperial-green)]' :
                horse.status === 'warning' ? 'bg-imperial-gold shadow-[0_0_6px_var(--color-imperial-gold)]' :
                'bg-imperial-red shadow-[0_0_6px_var(--color-imperial-red)]'
              }`} />
              <span className="text-[10px] text-imperial-gray">{horse.ministry}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Morning Briefing */}
      <div className="bg-imperial-panel border border-imperial-gray/30 rounded p-4">
        <h3 className="font-serif text-imperial-text mb-3 tracking-wider flex items-center text-sm">
          <Volume2 className="w-4 h-4 mr-2 text-imperial-blue" />
          早朝简报
        </h3>
        <ul className="space-y-3 text-xs text-imperial-gray">
          <li className="flex items-start">
            <span className="text-imperial-gold mr-2">▪</span>
            今日待办总量: 342件
          </li>
          <li className="flex items-start">
            <span className="text-imperial-green mr-2">▪</span>
            昨日办结率: 98.4%
          </li>
          <li className="flex items-start text-imperial-red">
            <span className="mr-2">▪</span>
            异常: 工部CI/CD节点超时
          </li>
        </ul>
      </div>

      {/* Alerts */}
      <div className="flex flex-col space-y-2">
        <div className="flex items-center text-imperial-red text-sm font-medium p-2 bg-imperial-red/10 rounded border border-imperial-red/20">
          <AlertTriangle className="w-4 h-4 mr-2" />
          工部流水线阻塞
        </div>
      </div>
      
    </div>
  );
}
