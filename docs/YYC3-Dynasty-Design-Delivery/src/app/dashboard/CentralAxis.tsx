import React from 'react';
import { NodeCard } from '../components/ui/NodeCard';
import { Crown, Book, Landmark, GitMerge, Inbox, Activity } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

export function CentralAxis() {
  return (
    <div className="flex-1 flex flex-col items-center relative py-8 overflow-y-auto min-h-0 custom-scrollbar">
      {/* The glowing golden central axis line */}
      <div className="absolute top-0 bottom-0 w-[2px] bg-imperial-gold/20 left-1/2 -translate-x-1/2">
        <div className="absolute top-1/4 w-[4px] h-[40px] bg-imperial-gold shadow-[0_0_12px_rgba(212,175,55,1)] rounded-full -left-[1px] animate-pulse" />
      </div>

      {/* 1. Heaven (Emperor) */}
      <div className="relative z-10 w-[200px] mb-12 group cursor-pointer">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-10 bg-imperial-red/20 rounded-full flex items-center justify-center border border-imperial-red/50 shadow-[0_0_15px_rgba(200,37,6,0.5)] z-20 group-hover:scale-110 transition-transform">
          <Crown className="w-5 h-5 text-imperial-gold" />
        </div>
        <NodeCard title="皇帝" className="pt-8 text-center bg-gradient-to-b from-imperial-panel to-imperial-purple/80 border-t-imperial-gold shadow-[0_0_20px_rgba(212,175,55,0.15)]">
          <div className="text-2xl font-mono text-imperial-gold mb-1">99.9%</div>
          <div className="text-xs">全局健康度</div>
        </NodeCard>
      </div>

      {/* 2. Mingtang (Crown Prince) */}
      <div className="relative z-10 w-[240px] mb-12">
        <NodeCard title="太子" icon={<Book className="w-5 h-5" />} className="text-center">
          <div className="flex justify-between mt-2 px-2">
            <div className="flex flex-col">
              <span className="text-lg text-imperial-text font-mono">12</span>
              <span className="text-[10px]">待分拣</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg text-imperial-text font-mono">342</span>
              <span className="text-[10px]">今日旨意</span>
            </div>
          </div>
        </NodeCard>
      </div>

      {/* 3. Yingtian Gate (Three Departments) */}
      <div className="relative z-10 w-full max-w-[600px] mb-12">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-imperial-panel px-4 py-1 rounded-full border border-imperial-gold/30 text-imperial-gold text-xs font-serif tracking-widest z-20">
          应天门
        </div>
        <div className="flex justify-between gap-4 w-full">
          <NodeCard title="中书省" className="flex-1 border-t-imperial-blue shadow-[0_0_10px_rgba(46,94,170,0.1)]">
            <div className="text-center mt-2">
              <Badge variant="blue">草拟中</Badge>
              <div className="mt-2 text-2xl font-mono text-imperial-text">4</div>
            </div>
          </NodeCard>
          <NodeCard title="门下省" className="flex-1 border-t-imperial-gold shadow-[0_0_10px_rgba(212,175,55,0.1)]">
            <div className="text-center mt-2">
              <Badge variant="gold">审议中</Badge>
              <div className="mt-2 text-2xl font-mono text-imperial-text">7</div>
            </div>
          </NodeCard>
          <NodeCard title="尚书省" className="flex-1 border-t-imperial-green shadow-[0_0_10px_rgba(74,112,101,0.1)]">
            <div className="text-center mt-2">
              <Badge variant="green">待派发</Badge>
              <div className="mt-2 text-2xl font-mono text-imperial-text">2</div>
            </div>
          </NodeCard>
        </div>
      </div>

      {/* 4. Tianjin Bridge (Six Ministries) */}
      <div className="relative z-10 w-full max-w-[800px] mb-12">
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[60px] border-y-2 border-imperial-gold/20 bg-imperial-gold/5 -z-10 flex items-center justify-center">
          <span className="text-imperial-gold/30 font-serif tracking-[0.5em]">天津桥</span>
        </div>
        <div className="grid grid-cols-2 gap-x-[160px] gap-y-4 px-12">
          {/* Left Column */}
          <div className="space-y-4">
            <NodeCard title="户部" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-l-imperial-green">
              <div className="flex flex-col items-end">
                <span className="text-xs text-imperial-gray">并发</span>
                <span className="font-mono text-imperial-text">15</span>
              </div>
            </NodeCard>
            <NodeCard title="礼部" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-l-imperial-gold">
              <div className="flex flex-col items-end">
                <span className="text-xs text-imperial-gray">并发</span>
                <span className="font-mono text-imperial-text">8</span>
              </div>
            </NodeCard>
            <NodeCard title="吏部" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-l-imperial-blue">
              <div className="flex flex-col items-end">
                <span className="text-xs text-imperial-gray">并发</span>
                <span className="font-mono text-imperial-text">24</span>
              </div>
            </NodeCard>
          </div>
          {/* Right Column */}
          <div className="space-y-4">
            <NodeCard title="兵部" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-r-imperial-red flex-row-reverse">
              <div className="flex flex-col items-start">
                <span className="text-xs text-imperial-gray">并发</span>
                <span className="font-mono text-imperial-text">12</span>
              </div>
            </NodeCard>
            <NodeCard title="刑部" status="warning" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-r-imperial-gold flex-row-reverse">
              <div className="flex flex-col items-start">
                <span className="text-xs text-imperial-gray">预警</span>
                <span className="font-mono text-imperial-gold">3</span>
              </div>
            </NodeCard>
            <NodeCard title="工部" status="error" className="h-[80px] flex items-center justify-between !py-2 !pr-4 border-r-imperial-red flex-row-reverse shadow-[0_0_15px_rgba(200,37,6,0.15)]">
              <div className="flex flex-col items-start">
                <span className="text-xs text-imperial-gray">故障</span>
                <span className="font-mono text-imperial-red">1</span>
              </div>
            </NodeCard>
          </div>
        </div>
      </div>

      {/* 5. Dingding Gate (Summary) */}
      <div className="relative z-10 w-[300px]">
        <NodeCard title="定鼎门" icon={<Landmark className="w-5 h-5" />} className="text-center bg-black/40 border-imperial-gray/50">
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-mono text-imperial-gold">98.4%</span>
              <span className="text-[10px]">办结率</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-mono text-imperial-gold">1.2h</span>
              <span className="text-[10px]">平均耗时</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-mono text-imperial-gold">95%</span>
              <span className="text-[10px]">通过率</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-mono text-imperial-red">3</span>
              <span className="text-[10px]">异常数</span>
            </div>
          </div>
        </NodeCard>
      </div>
    </div>
  );
}
