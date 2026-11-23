import React, { useState } from 'react';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { CentralAxis } from './CentralAxis';
import { EdictModal } from './EdictModal'; // P3 Modal

export function DashboardPage() {
  const [isEdictModalOpen, setIsEdictModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] relative overflow-hidden font-sans flex flex-col">
      {/* Background Texture & Lines */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526289034009-0240ddb68ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwY3liZXIlMjBhYnN0cmFjdCUyMHRleHR1cmV8ZW58MXx8fHwxNzgxMzE2NDcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-bg-primary)] pointer-events-none" />

      {/* Top Header / App Bar */}
      <header className="h-[64px] border-b border-imperial-gold/20 flex items-center justify-between px-6 bg-[var(--color-bg-primary)]/80 backdrop-blur z-20">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-serif font-bold text-imperial-gold tracking-[0.2em]">三省六部 · 敕令</h1>
          <span className="text-xs text-imperial-gray tracking-widest uppercase border-l border-imperial-gray/30 pl-4">YanYu Edict Protocol</span>
        </div>
        <div className="flex items-center space-x-4 text-sm font-medium">
          <button className="text-imperial-gold hover:text-imperial-gold/80 transition-colors">全局看板</button>
          <button className="text-imperial-gray hover:text-imperial-text transition-colors">藏经阁</button>
          <button className="text-imperial-gray hover:text-imperial-text transition-colors">工部作坊</button>
          <button className="text-imperial-gray hover:text-imperial-text transition-colors">竹箴典章</button>
          <button className="text-imperial-gray hover:text-imperial-text transition-colors">考课院</button>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-imperial-green animate-pulse" />
            <span className="text-imperial-gray">永熙三年 · 卯时</span>
          </div>
          <button 
            onClick={() => setIsEdictModalOpen(true)}
            className="px-4 py-1.5 border border-imperial-gold/50 text-imperial-gold text-xs rounded hover:bg-imperial-gold/10 transition-colors"
          >
            查阅圣旨
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden p-6 z-10 relative">
        <LeftSidebar />
        <CentralAxis />
        <RightSidebar />
      </main>

      {/* Footer Signature */}
      <div className="absolute bottom-4 left-6 text-xs text-imperial-gray/50 tracking-widest pointer-events-none">
        紫微城 · 洛阳
      </div>

      {/* P3 Modal */}
      {isEdictModalOpen && (
        <EdictModal onClose={() => setIsEdictModalOpen(false)} />
      )}
    </div>
  );
}
