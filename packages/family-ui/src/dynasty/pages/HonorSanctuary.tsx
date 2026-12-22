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

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Honor {
  id: string;
  name: string;
  dynasty: string;
  rarity: '神话' | '传说' | '史诗' | '稀有' | '精良' | '普通';
  category: string;
  desc: string;
  earned: boolean;
  earnedAt?: string;
  icon: string;
}

const RARITY_ORDER: Record<string, number> = {
  神话: 6,
  传说: 5,
  史诗: 4,
  稀有: 3,
  精良: 2,
  普通: 1,
};
const RARITY_COLORS: Record<string, string> = {
  神话: '#FF6B35',
  传说: '#D4A843',
  史诗: '#9B59B6',
  稀有: '#3498DB',
  精良: '#2ECC71',
  普通: '#95A5A6',
};

const ALL_HONORS: Honor[] = [
  {
    id: 'h1',
    name: '开天辟地',
    dynasty: 'sui',
    rarity: '神话',
    category: '革新',
    desc: '完成初次系统部署与架构搭建',
    earned: true,
    earnedAt: '2026-01-15',
    icon: '🌋',
  },
  {
    id: 'h2',
    name: '三省同心',
    dynasty: 'tang',
    rarity: '传说',
    category: '治理',
    desc: '三省联合议事超过 100 次',
    earned: true,
    earnedAt: '2026-03-20',
    icon: '🏛️',
  },
  {
    id: 'h3',
    name: '六部皆行',
    dynasty: 'tang',
    rarity: '史诗',
    category: '治理',
    desc: '六部 Agent 全部激活并运行',
    earned: true,
    earnedAt: '2026-05-01',
    icon: '⚙️',
  },
  {
    id: 'h4',
    name: '千言万语',
    dynasty: 'tang',
    rarity: '史诗',
    category: '文韬',
    desc: '累计生成超过 1000 条旨意',
    earned: false,
    icon: '📜',
  },
  {
    id: 'h5',
    name: '金玉满堂',
    dynasty: 'sui',
    rarity: '稀有',
    category: '革新',
    desc: '桥接映射达到 50 条',
    earned: true,
    earnedAt: '2026-06-10',
    icon: '🌉',
  },
  {
    id: 'h6',
    name: '万邦来朝',
    dynasty: 'tang',
    rarity: '传说',
    category: '盛世',
    desc: 'Family 与 Dynasty 全双工通信',
    earned: false,
    icon: '🌍',
  },
  {
    id: 'h7',
    name: '百战不殆',
    dynasty: 'beiwei',
    rarity: '史诗',
    category: '警世',
    desc: '安全审计通过 100 次无高危',
    earned: false,
    icon: '🛡️',
  },
  {
    id: 'h8',
    name: '笔下生花',
    dynasty: 'tang',
    rarity: '稀有',
    category: '文韬',
    desc: '文档自动化产出超过 500 篇',
    earned: false,
    icon: '🖋️',
  },
  {
    id: 'h9',
    name: '运筹帷幄',
    dynasty: 'donghan',
    rarity: '稀有',
    category: '治理',
    desc: '成功调度跨部门任务 200+',
    earned: true,
    earnedAt: '2026-04-18',
    icon: '🧮',
  },
  {
    id: 'h10',
    name: '海纳百川',
    dynasty: 'tang',
    rarity: '稀有',
    category: '文韬',
    desc: '启用 10 个不同技能的 Skill',
    earned: false,
    icon: '📚',
  },
  {
    id: 'h11',
    name: '天道酬勤',
    dynasty: 'sui',
    rarity: '精良',
    category: '革新',
    desc: '连续运行 7 天无故障',
    earned: true,
    earnedAt: '2026-02-28',
    icon: '💪',
  },
  {
    id: 'h12',
    name: '火眼金睛',
    dynasty: 'xizhou',
    rarity: '精良',
    category: '警世',
    desc: '检测并处理异常事件 50 次',
    earned: false,
    icon: '👁️',
  },
  {
    id: 'h13',
    name: '独当一面',
    dynasty: 'shang',
    rarity: '精良',
    category: '治理',
    desc: '单个 Agent 独立完成任务 50+',
    earned: true,
    earnedAt: '2026-05-22',
    icon: '⭐',
  },
  {
    id: 'h14',
    name: '一马当先',
    dynasty: 'tang',
    rarity: '普通',
    category: '盛世',
    desc: '首次完成全流程旨意派发',
    earned: true,
    earnedAt: '2026-01-20',
    icon: '🐎',
  },
  {
    id: 'h15',
    name: '初出茅庐',
    dynasty: 'xia',
    rarity: '普通',
    category: '革新',
    desc: '完成第一个 Agent 配置',
    earned: true,
    earnedAt: '2026-01-10',
    icon: '🌱',
  },
  {
    id: 'h16',
    name: '众志成城',
    dynasty: 'tang',
    rarity: '传说',
    category: '盛世',
    desc: '双架构同时在线 30 天',
    earned: false,
    icon: '🤝',
  },
  {
    id: 'h17',
    name: '百尺竿头',
    dynasty: 'tang',
    rarity: '精良',
    category: '文韬',
    desc: '代码质量评分达到 A 级',
    earned: false,
    icon: '📈',
  },
];

const CATEGORIES = ['全部', '治理', '文韬', '革新', '盛世', '警世'];

const RARITY_GRADIENTS: Record<string, string> = {
  神话: 'from-[#FF6B35]/20 via-[#FF6B35]/5 to-transparent',
  传说: 'from-[#D4A843]/20 via-[#D4A843]/5 to-transparent',
  史诗: 'from-[#9B59B6]/20 via-[#9B59B6]/5 to-transparent',
  稀有: 'from-[#3498DB]/20 via-[#3498DB]/5 to-transparent',
  精良: 'from-[#2ECC71]/15 via-[#2ECC71]/5 to-transparent',
  普通: 'from-[#95A5A6]/10 via-[#95A5A6]/3 to-transparent',
};

type SortBy = 'rarity' | 'name';

export function HonorSanctuary(): React.ReactElement {
  const [filter, setFilter] = useState('全部');
  const [showEarned, setShowEarned] = useState<'all' | 'earned' | 'unearned'>('all');
  const [selectedRarity, setSelectedRarity] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>('rarity');

  const earnedCount = ALL_HONORS.filter((h) => h.earned).length;
  const totalCount = ALL_HONORS.length;

  const filtered = useMemo(() => {
    return ALL_HONORS.filter((h) => {
      if (filter !== '全部' && h.category !== filter) return false;
      if (showEarned === 'earned' && !h.earned) return false;
      if (showEarned === 'unearned' && h.earned) return false;
      if (selectedRarity && h.rarity !== selectedRarity) return false;
      return true;
    }).sort((a, b) => {
      if (a.earned !== b.earned) return a.earned ? -1 : 1;
      if (sortBy === 'rarity') return (RARITY_ORDER[b.rarity] ?? 0) - (RARITY_ORDER[a.rarity] ?? 0);
      return a.name.localeCompare(b.name, 'zh-CN');
    });
  }, [filter, showEarned, selectedRarity, sortBy]);

  return (
    <div className="max-w-[1200px] mx-auto pt-8 px-6 min-h-[calc(100vh-100px)]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-serif text-[var(--color-accent-gold)] tracking-widest drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
          凌烟阁 · 勋章殿
        </h1>
        <p className="text-[var(--color-accent-gold)]/70 text-sm mt-2 font-serif">
          功勋永载 · 荣誉传承
        </p>
      </div>

      <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-center gap-8">
          <div className="text-center">
            <div className="text-3xl font-mono text-[var(--color-accent-emerald)]">
              {earnedCount}
            </div>
            <div className="text-xs text-[var(--color-text-secondary)] mt-1">已获得</div>
          </div>
          <div className="w-px h-12 bg-[var(--color-accent-gold)]/20" />
          <div className="text-center">
            <div className="text-3xl font-mono text-[var(--color-text-primary)]">{totalCount}</div>
            <div className="text-xs text-[var(--color-text-secondary)] mt-1">总计</div>
          </div>
          <div className="w-px h-12 bg-[var(--color-accent-gold)]/20" />
          <div className="text-center">
            <div className="text-3xl font-mono text-[var(--color-accent-gold)]">
              {Math.round((earnedCount / totalCount) * 100)}%
            </div>
            <div className="text-xs text-[var(--color-text-secondary)] mt-1">完成度</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <div className="flex gap-2">
          {(['all', 'earned', 'unearned'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setShowEarned(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                showEarned === s
                  ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]'
                  : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
              }`}
            >
              {s === 'all' ? '全部' : s === 'earned' ? '已获得' : '未获得'}
            </button>
          ))}
        </div>
        <div className="w-px h-6 bg-[var(--color-accent-gold)]/20" />
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filter === c
                  ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]'
                  : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => setSortBy(sortBy === 'rarity' ? 'name' : 'rarity')}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50"
          >
            排序: {sortBy === 'rarity' ? '稀有度' : '名称'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((honor, idx) => (
            <motion.div
              key={honor.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() =>
                setSelectedRarity(selectedRarity === honor.rarity ? null : honor.rarity)
              }
              className={`relative bg-[var(--color-bg-secondary)] border rounded-lg p-4 flex flex-col items-center text-center transition-all cursor-pointer hover:-translate-y-1 overflow-hidden ${
                honor.earned
                  ? 'border-[var(--color-accent-gold)]/40 hover:shadow-[0_4px_20px_rgba(212,168,67,0.2)]'
                  : 'border-[var(--color-text-secondary)]/20 opacity-55 grayscale hover:opacity-80 hover:grayscale-[50%]'
              }`}
              style={
                honor.earned
                  ? {
                      backgroundImage: `linear-gradient(135deg, ${RARITY_COLORS[honor.rarity]}12, transparent 60%)`,
                    }
                  : undefined
              }
            >
              <span className="text-3xl mb-2">{honor.icon}</span>
              <div
                className="text-[10px] px-2 py-0.5 rounded-full mb-2 font-medium"
                style={{
                  backgroundColor: `${RARITY_COLORS[honor.rarity] ?? '#95A5A6'}20`,
                  color: RARITY_COLORS[honor.rarity] ?? '#95A5A6',
                }}
              >
                {honor.rarity}
              </div>
              <h3 className="text-xs font-serif text-[var(--color-text-primary)] font-bold leading-tight">
                {honor.name}
              </h3>
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 leading-tight">
                {honor.desc}
              </p>
              {honor.earned && honor.earnedAt && (
                <p className="text-[9px] text-[var(--color-accent-gold)]/70 mt-2">
                  {honor.earnedAt}
                </p>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="flex items-center justify-center h-48 text-[var(--color-text-secondary)] text-sm">
          暂无匹配的勋章
        </div>
      )}
    </div>
  );
}
