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

interface SkillEntry {
  id: string;
  name: string;
  category: string;
  dynasty: string;
  desc: string;
  active: boolean;
  usageCount: number;
  lastUsed?: string;
  icon: string;
  keywords: string[];
}

const SKILLS: SkillEntry[] = [
  {
    id: 's1',
    name: '智能路由',
    category: '治理',
    dynasty: 'tang',
    desc: '基于消息内容动态路由到最优 Agent',
    active: true,
    usageCount: 342,
    lastUsed: '2026-07-11',
    icon: '🔀',
    keywords: ['路由', '调度', '负载'],
  },
  {
    id: 's2',
    name: '多模型桥接',
    category: '革新',
    dynasty: 'sui',
    desc: '在 Family 与 Dynasty 间统一任务模型转换',
    active: true,
    usageCount: 215,
    lastUsed: '2026-07-12',
    icon: '🌉',
    keywords: ['桥接', '转换', '映射'],
  },
  {
    id: 's3',
    name: '旨意生命周期',
    category: '治理',
    dynasty: 'tang',
    desc: '完整的旨意从创建到归档的流程管理',
    active: true,
    usageCount: 178,
    lastUsed: '2026-07-10',
    icon: '📜',
    keywords: ['流程', '状态机', '审批'],
  },
  {
    id: 's4',
    name: '安全沙箱',
    category: '警世',
    dynasty: 'xingbu',
    desc: '隔离执行环境保障系统安全',
    active: true,
    usageCount: 521,
    lastUsed: '2026-07-12',
    icon: '🛡️',
    keywords: ['沙箱', '隔离', '安全'],
  },
  {
    id: 's5',
    name: '日志审计',
    category: '警世',
    dynasty: 'xingbu',
    desc: '全链路操作日志追踪与异常告警',
    active: false,
    usageCount: 89,
    icon: '📋',
    keywords: ['日志', '审计', '追踪'],
  },
  {
    id: 's6',
    name: '多语言翻译',
    category: '文韬',
    dynasty: 'tang',
    desc: '支持中英日韩等多语言自动翻译',
    active: true,
    usageCount: 156,
    lastUsed: '2026-07-09',
    icon: '🌍',
    keywords: ['翻译', 'NLP', '多语言'],
  },
  {
    id: 's7',
    name: '代码生成',
    category: '文韬',
    dynasty: 'bingbu',
    desc: '根据需求自动生成标准化代码',
    active: true,
    usageCount: 267,
    lastUsed: '2026-07-11',
    icon: '⚡',
    keywords: ['代码', '生成', '模板'],
  },
  {
    id: 's8',
    name: '数据管道',
    category: '革新',
    dynasty: 'hubu',
    desc: '大规模数据 ETL 与实时流处理',
    active: false,
    usageCount: 45,
    icon: '📊',
    keywords: ['ETL', '管道', '流处理'],
  },
  {
    id: 's9',
    name: '文档自动化',
    category: '文韬',
    dynasty: 'libu',
    desc: '自动生成报告、文档和知识库',
    active: true,
    usageCount: 198,
    lastUsed: '2026-07-08',
    icon: '📄',
    keywords: ['文档', '报告', '自动化'],
  },
  {
    id: 's10',
    name: '性能监控',
    category: '治理',
    dynasty: 'gongbu',
    desc: '实时监控系统性能与资源使用',
    active: true,
    usageCount: 432,
    lastUsed: '2026-07-12',
    icon: '📈',
    keywords: ['监控', '性能', '指标'],
  },
  {
    id: 's11',
    name: '异常检测',
    category: '警世',
    dynasty: 'xingbu',
    desc: '基于规则和 ML 的异常行为检测',
    active: false,
    usageCount: 67,
    icon: '🔍',
    keywords: ['检测', '异常', 'ML'],
  },
  {
    id: 's12',
    name: '技能编排',
    category: '革新',
    dynasty: 'sui',
    desc: '将多个 Skill 组合为复杂工作流',
    active: true,
    usageCount: 134,
    lastUsed: '2026-07-07',
    icon: '🧩',
    keywords: ['编排', '工作流', '组合'],
  },
];

const CATEGORIES = ['全部', '治理', '文韬', '革新', '警世'];

type SortKey = 'usage' | 'name';

export function LibraryHall(): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [showActive, setShowActive] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('usage');

  const filtered = useMemo(() => {
    return SKILLS.filter((s) => {
      if (categoryFilter !== '全部' && s.category !== categoryFilter) return false;
      if (showActive === 'active' && !s.active) return false;
      if (showActive === 'inactive' && s.active) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return s.name.includes(q) || s.desc.includes(q) || s.keywords.some((k) => k.includes(q));
      }
      return true;
    }).sort((a, b) => {
      if (sortKey === 'usage') return b.usageCount - a.usageCount;
      return a.name.localeCompare(b.name, 'zh-CN');
    });
  }, [searchQuery, categoryFilter, showActive, sortKey]);

  const activeCount = SKILLS.filter((s) => s.active).length;
  const totalUsage = SKILLS.reduce((sum, s) => sum + s.usageCount, 0);

  return (
    <div className="max-w-[1200px] mx-auto pt-8 px-6 min-h-[calc(100vh-100px)]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-serif text-[var(--color-accent-gold)] tracking-widest drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
          尚书省 · 技法库
        </h1>
        <p className="text-[var(--color-accent-gold)]/70 text-sm mt-2 font-serif">
          百工技艺 · 藏经纳典
        </p>
      </div>

      <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--color-text-secondary)]">
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索技能名称、描述或关键词..."
              className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)]/20 rounded-lg py-2.5 pl-10 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/50 focus:outline-none focus:border-[var(--color-accent-gold)]/60 transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent-emerald)]"></span>
              {activeCount} 激活
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent-gold)]"></span>
              {totalUsage} 次使用
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <div className="flex gap-2">
          {(['all', 'active', 'inactive'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setShowActive(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                showActive === s
                  ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]'
                  : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
              }`}
            >
              {s === 'all' ? '全部' : s === 'active' ? '已激活' : '未激活'}
            </button>
          ))}
        </div>
        <div className="w-px h-6 bg-[var(--color-accent-gold)]/20" />
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                categoryFilter === c
                  ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]'
                  : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <button
            onClick={() => setSortKey(sortKey === 'usage' ? 'name' : 'usage')}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50"
          >
            排序: {sortKey === 'usage' ? '使用量' : '名称'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, idx) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.03 }}
              className={`bg-[var(--color-bg-secondary)] border rounded-lg p-5 transition-all hover:-translate-y-0.5 ${
                skill.active
                  ? 'border-[var(--color-accent-gold)]/30 hover:shadow-[0_4px_20px_rgba(212,168,67,0.15)]'
                  : 'border-[var(--color-text-secondary)]/20 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[var(--color-text-primary)]">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] text-[var(--color-accent-gold)]">
                      {skill.category} · {skill.dynasty}
                    </span>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded ${
                    skill.active
                      ? 'bg-[var(--color-accent-emerald)]/15 text-[var(--color-accent-emerald)]'
                      : 'bg-[var(--color-text-secondary)]/15 text-[var(--color-text-secondary)]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${skill.active ? 'bg-[var(--color-accent-emerald)]' : 'bg-[var(--color-text-secondary)]'}`}
                  ></span>
                  {skill.active ? '已激活' : '未激活'}
                </div>
              </div>
              <p className="text-xs text-[var(--color-text-secondary)] mb-3 leading-relaxed">
                {skill.desc}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {skill.keywords.map((k) => (
                  <span
                    key={k}
                    className="text-[9px] px-2 py-0.5 rounded bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]/80"
                  >
                    {k}
                  </span>
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-[var(--color-text-secondary)]/70 border-t border-[var(--color-accent-gold)]/10 pt-2">
                <span>使用 {skill.usageCount} 次</span>
                {skill.lastUsed && <span>最近使用: {skill.lastUsed}</span>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="flex items-center justify-center h-48 text-[var(--color-text-secondary)] text-sm">
          {searchQuery ? '未找到匹配的技能' : '暂无技能数据'}
        </div>
      )}
    </div>
  );
}
