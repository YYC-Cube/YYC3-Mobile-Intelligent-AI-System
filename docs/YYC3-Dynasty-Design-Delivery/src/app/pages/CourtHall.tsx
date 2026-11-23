import { motion } from "motion/react";
import { Link } from "react-router";

export function CourtHall() {
  const departments = [
    { id: "hu", name: "户部", icon: "🧮", status: "normal" },
    { id: "li", name: "礼部", icon: "📜", status: "normal" },
    { id: "bing", name: "兵部", icon: "⚔️", status: "warning" },
    { id: "xing", name: "刑部", icon: "⚖️", status: "normal" },
    { id: "gong", name: "工部", icon: "🔨", status: "normal" },
    { id: "li2", name: "吏部", icon: "👲", status: "normal" },
  ];

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] flex justify-center px-6 overflow-x-hidden">
      {/* Background with slight map texture */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1699003789907-c92af635986c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwYW5jaWVudCUyMHBhaW50aW5nJTIwbWFwfGVufDF8fHx8MTc4MTMxNjU5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-[0.03] mix-blend-screen pointer-events-none" />

      {/* Grid container: 12 columns max-width 1440px */}
      <div className="w-full max-w-[1440px] grid grid-cols-12 gap-4 relative z-10 py-8">
        
        {/* Left Column: To-do tasks */}
        <div className="col-span-12 lg:col-span-3 xl:col-span-2 space-y-4 hidden lg:block">
          <h2 className="text-[var(--color-accent-gold)] font-serif text-sm font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[var(--color-accent-gold)] rounded-sm"></span>
            待办事务
          </h2>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-[var(--color-bg-secondary)] rounded border-l-4 border-[var(--color-accent-vermillion)] p-3 hover:bg-[#342A4D] transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[var(--color-text-primary)] text-xs font-medium group-hover:text-[var(--color-accent-gold)]">紧急敕令</span>
                <span className="text-[10px] text-[var(--color-text-secondary)] font-mono">#00{i}</span>
              </div>
              <div className="text-[10px] text-[var(--color-text-secondary)]">剩余时间: 2时辰</div>
            </div>
          ))}
        </div>

        {/* Center Column: Axis */}
        <div className="col-span-12 lg:col-span-6 xl:col-span-8 flex flex-col items-center relative min-h-[800px]">
          {/* Vertical Golden Line */}
          <div className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-accent-gold)]/80 via-[var(--color-accent-gold)]/30 to-[var(--color-accent-gold)]/80 z-0" />
          {/* Flowing Particle */}
          <motion.div 
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute w-2 h-6 bg-[var(--color-accent-gold)] rounded-full blur-[2px] shadow-[0_0_15px_var(--color-accent-gold)] z-0"
          />

          {/* 1. Heaven (Emperor) */}
          <Link to="/edict/new" className="relative z-10 mt-0 w-48 h-60 bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)] rounded-t-full flex flex-col items-center justify-start pt-6 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow group">
            <div className="absolute -top-6 w-12 h-12 bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)] rounded flex items-center justify-center shadow-[0_0_15px_var(--color-accent-gold)]">
              <span className="text-xl">👑</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[var(--color-accent-gold)] mt-4">天堂</h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1 mb-4">皇帝 · 决策</p>
            <div className="text-3xl font-mono text-[var(--color-text-primary)] font-light">98<span className="text-sm">%</span></div>
            <p className="text-[10px] text-[#4A7065] mt-1">全局健康度</p>
          </Link>

          {/* 2. Mingtang (Prince) */}
          <div className="relative z-10 mt-10 w-52 h-32 bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/50 rounded hover:border-[var(--color-accent-gold)] transition-colors flex flex-col items-center justify-center">
            <h3 className="font-serif text-lg text-[var(--color-text-primary)]">🎎 明堂</h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">太子 · 承旨分拣</p>
            <div className="mt-3 flex gap-4 text-xs">
              <span className="text-[var(--color-accent-gold)]">待分拣: 12</span>
              <span className="text-[#2E5EAA]">总旨意: 145</span>
            </div>
          </div>

          {/* 3. Yingtian Gate (3 Departments) */}
          <div className="relative z-10 mt-10 flex gap-2">
            <div className="w-40 h-44 bg-[var(--color-bg-secondary)] border-t-4 border-[#2E5EAA] rounded flex flex-col items-center justify-center p-4 hover:bg-[var(--color-bg-secondary)]/80 cursor-pointer">
              <span className="text-xl mb-2">📜</span>
              <h4 className="font-serif text-[var(--color-text-primary)]">中书省</h4>
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">草拟方案<br/>左阙</p>
              <div className="mt-4 w-2 h-2 rounded-full bg-[#4A7065] animate-pulse"></div>
            </div>
            <div className="w-40 h-44 bg-[var(--color-bg-secondary)] border-t-4 border-[var(--color-accent-gold)] rounded flex flex-col items-center justify-center p-4 hover:bg-[var(--color-bg-secondary)]/80 cursor-pointer">
              <span className="text-xl mb-2">🔍</span>
              <h4 className="font-serif text-[var(--color-text-primary)]">门下省</h4>
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">审议封驳<br/>中阙</p>
              <div className="mt-4 w-2 h-2 rounded-full bg-[#4A7065] animate-pulse"></div>
            </div>
            <div className="w-40 h-44 bg-[var(--color-bg-secondary)] border-t-4 border-[#4A7065] rounded flex flex-col items-center justify-center p-4 hover:bg-[var(--color-bg-secondary)]/80 cursor-pointer">
              <span className="text-xl mb-2">📮</span>
              <h4 className="font-serif text-[var(--color-text-primary)]">尚书省</h4>
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">政令派发<br/>右阙</p>
              <div className="mt-4 w-2 h-2 rounded-full bg-[#4A7065] animate-pulse"></div>
            </div>
          </div>

          {/* 4. Tianjin Bridge (6 Ministries) */}
          <div className="relative z-10 mt-10 w-full max-w-[640px] flex justify-between px-4 py-8 border-y-2 border-[var(--color-accent-gold)]/20 relative">
            <div className="absolute inset-0 bg-[var(--color-bg-secondary)]/30 rounded-full blur-xl -z-10"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {departments.map(dept => (
                <Link key={dept.id} to={`/department/${dept.id}`} className="bg-[#1A1F2E] border border-[var(--color-text-secondary)]/30 rounded p-3 flex flex-col hover:border-[var(--color-accent-gold)] transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-serif text-[var(--color-text-primary)]">{dept.icon} {dept.name}</span>
                    <span className={`w-2 h-2 rounded-full ${dept.status === 'normal' ? 'bg-[#4A7065]' : 'bg-[var(--color-accent-gold)] animate-pulse'}`}></span>
                  </div>
                  <div className="flex justify-between text-[10px] text-[var(--color-text-secondary)]">
                    <span>任务: 3</span>
                    <span>令牌: 5/10</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 5. Dingding Gate (Summary) */}
          <div 
            onClick={() => navigate('/archive')}
            className="relative z-10 mt-10 w-60 h-32 bg-[var(--color-bg-secondary)] border-b-8 border-[var(--color-accent-gold)] rounded-t-lg flex flex-col items-center justify-center p-4 cursor-pointer hover:bg-[#32284D] transition-colors"
          >
            <h3 className="font-serif text-[var(--color-accent-gold)] mb-4">定鼎门 (奏折阁)</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-center w-full">
              <div>
                <div className="text-lg font-mono text-[var(--color-text-primary)]">92%</div>
                <div className="text-[10px] text-[var(--color-text-secondary)]">办结率</div>
              </div>
              <div>
                <div className="text-lg font-mono text-[var(--color-text-primary)]">1.2h</div>
                <div className="text-[10px] text-[var(--color-text-secondary)]">均耗时</div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Status */}
        <div className="col-span-12 lg:col-span-3 xl:col-span-2 space-y-6 hidden lg:block">
          <div>
            <h2 className="text-[var(--color-accent-gold)] font-serif text-sm font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[var(--color-accent-gold)] rounded-sm"></span>
              系统状态
            </h2>
            <div className="bg-[var(--color-bg-secondary)] rounded p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-[var(--color-text-primary)]">核心链路</span>
                <span className="text-xs text-[#4A7065]">正常</span>
              </div>
              <div className="flex gap-1">
                {[1,2,3].map(i => (
                  <div key={i} className="flex-1 h-1.5 bg-[#4A7065] rounded-full"></div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[var(--color-accent-gold)] font-serif text-sm font-bold mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[var(--color-accent-gold)] rounded-sm"></span>
              早朝简报
            </h2>
            <div className="bg-[var(--color-bg-secondary)] rounded p-4 text-xs text-[var(--color-text-primary)] leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--color-accent-gold)]/10 flex items-center justify-center rounded-bl-lg">
                <span className="text-sm">🌅</span>
              </div>
              <p>昨日共下发旨意 145 道，办结 132 道。</p>
              <p className="mt-2 text-[var(--color-accent-gold)]">兵部并发任务较高，建议调配。</p>
            </div>
          </div>
          
          {/* 天子驾六 组件 */}
          <div className="bg-[#1A1F2E] border border-[var(--color-accent-gold)]/30 rounded p-4 relative overflow-hidden">
            <h3 className="text-xs font-serif text-[var(--color-accent-gold)] mb-3">天子驾六</h3>
            <div className="flex gap-2 justify-center mb-2">
              <div className="grid grid-cols-3 gap-1">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className={`w-4 h-3 rounded-sm ${i === 3 ? 'bg-[var(--color-accent-gold)] animate-pulse' : 'bg-[#4A7065]'}`} title={`马 ${i}`}></div>
                ))}
              </div>
              <div className="w-8 h-8 border-2 border-[var(--color-accent-gold)] rounded-sm flex items-center justify-center text-[10px] text-[var(--color-accent-gold)]">舆</div>
            </div>
            <p className="text-[10px] text-[var(--color-text-secondary)] text-center mt-2">兵部高负载中</p>
          </div>
        </div>
      </div>
    </div>
  );
}
