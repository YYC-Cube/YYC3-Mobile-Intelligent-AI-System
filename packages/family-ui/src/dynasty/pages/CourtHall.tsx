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

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { FamilyOrchestrationMode } from '@yyc3/family-agents';
import { useDynastyRuntime } from '../store/DynastyRuntimeContext.js';
import { NodeCard } from '../components/ui/NodeCard.js';

const MODE_LABELS: Record<FamilyOrchestrationMode, string> = {
  'family-only': '家人自治',
  'dynasty-only': '朝堂独治',
  'family+dynasty': '双架构共治',
};

const MODE_COLORS: Record<FamilyOrchestrationMode, string> = {
  'family-only': 'var(--color-accent-azure)',
  'dynasty-only': 'var(--color-accent-gold)',
  'family+dynasty': 'var(--color-accent-emerald)',
};

const FAMILY_MEMBER_NAMES: Record<string, string> = {
  qianhang: '言启·千行',
  thinker: '语枢·万物',
  prophet: '预见·先知',
  bole: '千里·伯乐',
  tianshu: '元启·天枢',
  guardian: '智云·守护',
  grandmaster: '格物·宗师',
  grace: '创想·灵韵',
};

const DYNASTY_AGENT_NAMES: Record<string, string> = {
  emperor: '天子',
  taizi: '太子',
  zhongshu: '中书省',
  menxia: '门下省',
  shangshu: '尚书省',
  hubu: '户部',
  libu: '礼部',
  bingbu: '兵部',
  xingbu: '刑部',
  gongbu: '工部',
  libu_hr: '吏部',
  zaochao: '早朝',
};

export function CourtHall(): React.ReactElement {
  const { mode, stats, bridgeStats, mappings, switchMode } = useDynastyRuntime();

  const departments = [
    {
      id: 'hubu',
      name: '户部',
      icon: '🧮',
      status: stats.dynastyTasks > 10 ? 'warning' : ('online' as const),
    },
    { id: 'libu', name: '礼部', icon: '📜', status: 'online' as const },
    {
      id: 'bingbu',
      name: '兵部',
      icon: '⚔️',
      status: stats.totalTasks > 20 ? 'warning' : ('online' as const),
    },
    {
      id: 'xingbu',
      name: '刑部',
      icon: '⚖️',
      status: bridgeStats.failedDispatches > 0 ? 'error' : ('online' as const),
    },
    { id: 'gongbu', name: '工部', icon: '🔨', status: 'online' as const },
    { id: 'libu_hr', name: '吏部', icon: '👲', status: 'online' as const },
  ];

  const healthScore = Math.max(
    0,
    Math.min(100, 100 - bridgeStats.failedDispatches * 10 - stats.totalTasks * 0.5),
  );

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] flex justify-center px-6 overflow-x-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1699003789907-c92af635986c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwYW5jaWVudCUyMHBhaW50aW5nJTIwbWFwfGVufDF8fHx8MTc4MTMxNjU5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-[0.03] mix-blend-screen pointer-events-none" />

      <div className="w-full max-w-[1440px] grid grid-cols-12 gap-4 relative z-10 py-8">
        <div className="col-span-12 lg:col-span-3 xl:col-span-2 space-y-4 hidden lg:block">
          <h2 className="text-[var(--color-accent-gold)] font-serif text-sm font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[var(--color-accent-gold)] rounded-sm"></span>
            运行状态
          </h2>
          <NodeCard title="总任务" icon="📊" status={stats.totalTasks > 30 ? 'warning' : 'online'}>
            <div className="text-2xl font-mono text-[var(--color-text-primary)]">
              {stats.totalTasks}
            </div>
          </NodeCard>
          <NodeCard
            title="双桥任务"
            icon="🌉"
            status={stats.bridgeTasks > 0 ? 'online' : 'offline'}
          >
            <div className="text-2xl font-mono text-[var(--color-accent-gold)]">
              {stats.bridgeTasks}
            </div>
          </NodeCard>
          <NodeCard title="桥接映射" icon="🔗" status="online">
            <div className="text-2xl font-mono text-[var(--color-text-primary)]">
              {mappings.length}
            </div>
          </NodeCard>
          <NodeCard
            title="全局健康度"
            icon="❤️"
            status={healthScore > 80 ? 'online' : healthScore > 50 ? 'warning' : 'error'}
          >
            <div
              className="text-2xl font-mono"
              style={{
                color:
                  healthScore > 80
                    ? 'var(--color-accent-emerald)'
                    : healthScore > 50
                      ? 'var(--color-accent-amber)'
                      : 'var(--color-accent-vermillion)',
              }}
            >
              {Math.round(healthScore)}%
            </div>
          </NodeCard>
        </div>

        <div className="col-span-12 lg:col-span-6 xl:col-span-8 flex flex-col items-center relative min-h-[800px]">
          <div className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-accent-gold)]/80 via-[var(--color-accent-gold)]/30 to-[var(--color-accent-gold)]/80 z-0" />
          <motion.div
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute w-2 h-6 bg-[var(--color-accent-gold)] rounded-full blur-[2px] shadow-[0_0_15px_var(--color-accent-gold)] z-0"
          />

          <div className="relative z-10 mt-0 w-48 h-60 bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)] rounded-t-full flex flex-col items-center justify-start pt-6 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-shadow group">
            <div className="absolute -top-6 w-12 h-12 bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)] rounded flex items-center justify-center shadow-[0_0_15px_var(--color-accent-gold)]">
              <span className="text-xl">👑</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[var(--color-accent-gold)] mt-4">
              天堂
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1 mb-4">皇帝 · 决策</p>
            <div className="text-3xl font-mono font-light" style={{ color: MODE_COLORS[mode] }}>
              {Math.round(healthScore)}
              <span className="text-sm">%</span>
            </div>
            <p className="text-[10px] text-[#4A7065] mt-1">全局健康度</p>

            <div className="mt-4 flex flex-col gap-1 w-full px-6">
              {(['family-only', 'dynasty-only', 'family+dynasty'] as FamilyOrchestrationMode[]).map(
                (m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    className={`text-[10px] py-1 px-2 rounded border transition-colors ${
                      mode === m
                        ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] border-[var(--color-accent-gold)]'
                        : 'text-[var(--color-text-secondary)] border-[var(--color-text-secondary)]/30 hover:border-[var(--color-accent-gold)]'
                    }`}
                  >
                    {MODE_LABELS[m]}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="relative z-10 mt-10 w-52 h-32 bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/50 rounded hover:border-[var(--color-accent-gold)] transition-colors flex flex-col items-center justify-center">
            <h3 className="font-serif text-lg text-[var(--color-text-primary)]">🎎 明堂</h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">太子 · 承旨分拣</p>
            <div className="mt-3 flex gap-4 text-xs">
              <span className="text-[var(--color-accent-gold)]">待分拣: {stats.activeEdicts}</span>
              <span className="text-[#2E5EAA]">总旨意: {stats.totalTasks}</span>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex gap-2">
            <NodeCard
              title="中书省"
              icon="📜"
              active={mode !== 'family-only'}
              status={mode === 'family-only' ? 'offline' : 'online'}
              className="w-40 h-44 items-center text-center"
            >
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">
                草拟方案
                <br />
                左阙
              </p>
            </NodeCard>
            <NodeCard
              title="门下省"
              icon="🔍"
              active={mode !== 'family-only'}
              status={mode === 'family-only' ? 'offline' : 'warning'}
              className="w-40 h-44 items-center text-center"
            >
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">
                审议把关
                <br />
                右阙
              </p>
            </NodeCard>
            <NodeCard
              title="尚书省"
              icon="📮"
              active={mode !== 'family-only'}
              status={mode === 'family-only' ? 'offline' : 'online'}
              className="w-40 h-44 items-center text-center"
            >
              <p className="text-[10px] text-[var(--color-text-secondary)] mt-1 text-center">
                派发调度
                <br />
                中枢
              </p>
            </NodeCard>
          </div>

          <div className="relative z-10 mt-10 w-full grid grid-cols-3 md:grid-cols-6 gap-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="bg-[var(--color-bg-secondary)] rounded border border-[var(--color-accent-gold)]/20 p-4 flex flex-col items-center hover:border-[var(--color-accent-gold)]/50 transition-colors cursor-pointer"
              >
                <span className="text-2xl mb-2">{dept.icon}</span>
                <h4 className="font-serif text-sm text-[var(--color-text-primary)]">{dept.name}</h4>
                <div
                  className={`mt-2 w-1.5 h-1.5 rounded-full ${
                    dept.status === 'warning'
                      ? 'bg-[var(--color-accent-amber)]'
                      : dept.status === 'error'
                        ? 'bg-[var(--color-accent-vermillion)]'
                        : 'bg-[var(--color-accent-emerald)]'
                  } animate-pulse`}
                ></div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 xl:col-span-2 hidden lg:block">
          <h2 className="text-[var(--color-accent-gold)] font-serif text-sm font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[var(--color-accent-gold)] rounded-sm"></span>
            Family ↔ Dynasty 映射
          </h2>
          <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
            {mappings.map((mapping, idx) => (
              <div
                key={idx}
                className="text-xs bg-[var(--color-bg-secondary)] p-3 rounded border-l-2 border-[var(--color-accent-gold)]"
              >
                <div className="flex justify-between text-[var(--color-text-primary)] mb-1">
                  <span>{FAMILY_MEMBER_NAMES[mapping.familyMember] ?? mapping.familyMember}</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <span>→</span>
                  <span className="text-[var(--color-accent-gold)]">
                    {DYNASTY_AGENT_NAMES[mapping.dynastyAgent] ?? mapping.dynastyAgent}
                  </span>
                </div>
                <div className="mt-1 text-[10px] text-[var(--color-text-secondary)]/70">
                  {mapping.skillCategories.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link
              to="/ai-family/dynasty/edict"
              className="block w-full py-2 text-center text-xs bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] rounded hover:bg-[#E5C158] transition-colors"
            >
              进入旨意工坊
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
