import React from 'react';
import { X, CheckCircle2, Circle } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { TokenButton } from '../components/ui/TokenButton';

interface EdictModalProps {
  onClose: () => void;
}

export function EdictModal({ onClose }: EdictModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0614]/85 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-[800px] h-[640px] flex animate-in fade-in zoom-in duration-300">
        
        {/* Scroll Body */}
        <div className="flex-1 bg-[#F5E6C8] rounded-sm relative shadow-2xl flex flex-col border-2 border-imperial-gold overflow-hidden">
          
          {/* Scroll Textures */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629968417850-3505f5180761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwcmljZSUyMHBhcGVyJTIwdGV4dHVyZXxlbnwxfHx8fDE3ODEzMTY0ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover opacity-20 mix-blend-multiply pointer-events-none" />
          
          {/* Left/Right woven edges */}
          <div className="absolute left-0 top-0 bottom-0 w-4 bg-imperial-gold/10 border-r border-imperial-gold/30" />
          <div className="absolute right-0 top-0 bottom-0 w-4 bg-imperial-gold/10 border-l border-imperial-gold/30" />

          {/* Top Header (Tian Tou) */}
          <div className="h-[40px] bg-[#1E3A5F] flex items-center justify-between px-6 z-10 border-b-2 border-imperial-gold/50 shadow-sm relative">
             <div className="flex items-center space-x-3">
               <div className="bg-imperial-gold px-2 py-0.5 text-[#1E3A5F] text-xs font-bold tracking-widest rounded-sm">敕书</div>
               <span className="text-white/80 font-mono text-xs">NO. ED-2026-004</span>
             </div>
             <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
               <X className="w-5 h-5" />
             </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto px-12 py-8 z-10 relative">
            <h2 className="font-serif text-2xl text-[#3C2E1E] font-bold text-center mb-8 tracking-widest">
              关于工部流水线扩容之敕书
            </h2>
            
            <div className="font-serif text-[#3C2E1E] leading-relaxed space-y-4 text-justify text-base">
              <p>门下：</p>
              <p className="indent-8">
                近日工部CI/CD衙署并发骤增，现存令牌调度不堪重负。特命尚书省统筹，调拨户部算力资源五十，暂借工部周转。
              </p>
              <p className="indent-8">
                着中书省草拟扩容方案，门下省查验合规。限三日内完成，不得有误。
              </p>
              <p className="indent-8">钦此。</p>
            </div>

            {/* Seals Area */}
            <div className="mt-16 pt-8 border-t border-[#3C2E1E]/20 flex justify-center space-x-6">
              <Seal active name="中书省印" type="blue" />
              <Seal active name="门下省印" type="gold" />
              <Seal name="尚书省印" type="green" />
              <Seal name="皇帝行玺" type="red" />
            </div>
          </div>

          {/* Bottom Footer (Di Tou) */}
          <div className="h-[50px] bg-[#1E3A5F] flex items-center justify-center space-x-4 z-10 border-t-2 border-imperial-gold/50 relative">
             <TokenButton variant="ghost" size="sm" onClick={onClose} className="text-white border-white/20">驳回修改</TokenButton>
             <TokenButton variant="primary" size="sm" className="bg-imperial-gold text-[#1E3A5F] border-imperial-gold hover:bg-imperial-gold/90">加盖尚书印</TokenButton>
          </div>
        </div>

        {/* Right Sidebar: Timeline */}
        <div className="w-[180px] bg-imperial-panel border border-imperial-gray/20 ml-4 rounded p-4 flex flex-col relative before:absolute before:left-[-16px] before:top-1/2 before:w-4 before:border-t before:border-imperial-gray/30">
          <h3 className="text-sm font-serif text-imperial-gold mb-6 border-b border-imperial-gray/30 pb-2">流转轨迹</h3>
          
          <div className="flex-1 flex flex-col space-y-6 relative">
            {/* Connecting line */}
            <div className="absolute left-[5px] top-2 bottom-6 w-[2px] bg-imperial-gray/20" />

            <TimelineNode title="降旨" dept="皇帝" time="08:00" status="completed" />
            <TimelineNode title="宣付" dept="太子" time="08:05" status="completed" />
            <TimelineNode title="草制" dept="中书省" time="08:45" status="completed" />
            <TimelineNode title="审覆" dept="门下省" time="09:30" status="completed" />
            <TimelineNode title="签押" dept="尚书省" time="--" status="current" />
            <TimelineNode title="执行" dept="工部" time="--" status="pending" />
            <TimelineNode title="覆奏" dept="定鼎门" time="--" status="pending" />
          </div>
        </div>

      </div>
    </div>
  );
}

function Seal({ name, active, type }: { name: string, active?: boolean, type: 'red'|'gold'|'blue'|'green' }) {
  const colors = {
    red: "border-[var(--color-accent-vermillion)] text-[var(--color-accent-vermillion)]",
    gold: "border-[var(--color-accent-gold)] text-[var(--color-accent-gold)]",
    blue: "border-[#2E5EAA] text-[#2E5EAA]",
    green: "border-[#4A7065] text-[#4A7065]"
  };
  
  return (
    <div className={`w-16 h-16 border-2 flex items-center justify-center rounded-sm relative ${active ? `${colors[type]} bg-[${type === 'red' ? 'var(--color-accent-vermillion)' : type === 'gold' ? 'var(--color-accent-gold)' : '#2E5EAA'}]/10` : 'border-gray-400/50 text-gray-400/50'} transition-all`}>
      {active && (
        <div className={`absolute inset-0 bg-current opacity-10 shadow-[inset_0_2px_8px_currentColor]`} />
      )}
      <div className="font-serif text-xs font-bold w-10 text-center leading-tight tracking-widest break-all" style={{ writingMode: 'vertical-rl' }}>
        {name}
      </div>
    </div>
  );
}

function TimelineNode({ title, dept, time, status }: { title: string, dept: string, time: string, status: 'completed'|'current'|'pending' }) {
  return (
    <div className="flex items-start relative z-10 group">
      <div className="mt-1 mr-3 bg-imperial-panel">
        {status === 'completed' && <CheckCircle2 className="w-3 h-3 text-imperial-green" />}
        {status === 'current' && <div className="w-3 h-3 rounded-full border-2 border-imperial-gold bg-imperial-gold/20 animate-pulse" />}
        {status === 'pending' && <Circle className="w-3 h-3 text-imperial-gray/40" />}
      </div>
      <div className="flex flex-col">
        <div className={`text-xs font-bold ${status === 'current' ? 'text-imperial-gold' : status === 'completed' ? 'text-imperial-text' : 'text-imperial-gray'}`}>
          {title}
        </div>
        <div className="text-[10px] text-imperial-gray mt-0.5">{dept}</div>
        <div className="text-[9px] font-mono text-imperial-gray/50 mt-0.5">{time}</div>
      </div>
    </div>
  );
}
