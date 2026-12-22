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

import { Link } from 'react-router-dom';
import { Bell, Settings, User } from 'lucide-react';

interface DynastyNavigationProps {
  current?: string;
}

export function DynastyNavigation({ current = 'court' }: DynastyNavigationProps) {
  const tabs = [
    { name: '朝堂总览', path: '/ai-family/dynasty/court' },
    { name: '旨意工坊', path: '/ai-family/dynasty/edict' },
    { name: '奏折阁', path: '/ai-family/dynasty/archive' },
    { name: '太史监候', path: '/ai-family/dynasty/monitor' },
    { name: '十三王朝', path: '/ai-family/dynasty/timeline' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#1A1F2E]/80 backdrop-blur-md border-b border-[var(--color-accent-gold)]/20 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="font-serif text-xl font-bold text-[var(--color-accent-gold)]">
          YYC³ Dynasty
        </h1>
        <div className="text-xs text-[var(--color-text-secondary)] flex items-center gap-2">
          <span>{tabs.find((t) => t.path.endsWith(`/${current}`))?.name || '朝堂'}</span>
        </div>
      </div>

      <div className="flex gap-6">
        {tabs.map((tab) => {
          const key = tab.path.split('/').pop() ?? '';
          const isActive = current === key || (current === '' && key === 'court');
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`text-sm font-medium px-2 py-4 border-b-2 transition-colors ${
                isActive
                  ? 'border-[var(--color-accent-gold)] text-[var(--color-accent-gold)]'
                  : 'border-transparent text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)]/80'
              }`}
            >
              {tab.name}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/30 flex items-center justify-center">
            <User size={16} className="text-[var(--color-accent-gold)]" />
          </div>
          <span className="text-xs">皇帝</span>
        </div>
        <button className="relative text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--color-accent-vermillion)]"></span>
        </button>
        <button className="text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
          <Settings size={18} />
        </button>
      </div>
    </nav>
  );
}
