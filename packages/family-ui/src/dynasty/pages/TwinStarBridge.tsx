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
import { motion } from 'motion/react';
import { useDynastyRuntime } from '../store/DynastyRuntimeContext.js';

interface FamilyMemberInfo {
  id: string;
  name: string;
  role: string;
  icon: string;
  color: string;
}

const FAMILY_MEMBERS: FamilyMemberInfo[] = [
  { id: 'qianhang', name: '言启·千行', role: '沟通桥梁', icon: '👂', color: '#4A90D9' },
  { id: 'thinker', name: '语枢·万物', role: '思维中枢', icon: '🧠', color: '#9B59B6' },
  { id: 'grace', name: '创想·灵韵', role: '创意源泉', icon: '🎨', color: '#E67E22' },
  { id: 'prophet', name: '预见·先知', role: '预测分析', icon: '🔮', color: '#2ECC71' },
  { id: 'guardian', name: '智云·守护', role: '安全防护', icon: '🛡️', color: '#E74C3C' },
  { id: 'grandmaster', name: '格物·宗师', role: '知识管理', icon: '⚖️', color: '#F1C40F' },
  { id: 'bole', name: '千里·伯乐', role: '人才发现', icon: '⭐', color: '#1ABC9C' },
  { id: 'tianshu', name: '元启·天枢', role: '架构核心', icon: '⚙️', color: '#34495E' },
];

const DYNASTY_AGENTS = [
  { id: 'emperor', name: '天子', role: '决策', icon: '👑' },
  { id: 'taizi', name: '太子', role: '承旨', icon: '🎎' },
  { id: 'zhongshu', name: '中书省', role: '草拟', icon: '📜' },
  { id: 'menxia', name: '门下省', role: '审议', icon: '🔍' },
  { id: 'shangshu', name: '尚书省', role: '派发', icon: '📮' },
  { id: 'hubu', name: '户部', role: '数据', icon: '🧮' },
  { id: 'libu', name: '礼部', role: '文档', icon: '📄' },
  { id: 'bingbu', name: '兵部', role: '开发', icon: '⚔️' },
  { id: 'xingbu', name: '刑部', role: '审计', icon: '⚖️' },
  { id: 'gongbu', name: '工部', role: '运维', icon: '🔨' },
  { id: 'libu_hr', name: '吏部', role: '人事', icon: '👲' },
  { id: 'zaochao', name: '早朝', role: '广播', icon: '📢' },
];

const BRIDGE_ACTIONS = [
  { id: 'ba1', action: '派遣任务', from: 'dynasty', desc: '朝堂将旨意派发至 Family 执行' },
  { id: 'ba2', action: '回奏结果', from: 'family', desc: 'Family 将执行结果回传朝堂' },
  { id: 'ba3', action: '同步状态', from: 'both', desc: '双架构实时同步运行状态' },
  { id: 'ba4', action: '技能请求', from: 'family', desc: 'Family 向 Dynasty 请求特定技能' },
  { id: 'ba5', action: '指令下达', from: 'dynasty', desc: '朝堂向 Family 下达配置指令' },
];

export function TwinStarBridge(): React.ReactElement {
  const { mode, bridgeStats, mappings } = useDynastyRuntime();
  const [hoveredFamily, setHoveredFamily] = useState<string | null>(null);
  const [hoveredDynasty, setHoveredDynasty] = useState<string | null>(null);

  const mappedFamilyIds = useMemo(
    () => new Set<string>(mappings.map((m) => m.familyMember)),
    [mappings],
  );
  const mappedDynastyIds = useMemo(
    () => new Set<string>(mappings.map((m) => m.dynastyAgent)),
    [mappings],
  );

  const bridgeHealth = useMemo(() => {
    const success = bridgeStats.successfulDispatches;
    const failed = bridgeStats.failedDispatches;
    const total = success + failed;
    return total > 0 ? Math.round((success / total) * 100) : 100;
  }, [bridgeStats]);

  return (
    <div className="max-w-[1200px] mx-auto pt-8 px-6 min-h-[calc(100vh-100px)]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-serif text-[var(--color-accent-gold)] tracking-widest drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
          天津桥 · 跨域星桥
        </h1>
        <p className="text-[var(--color-accent-gold)]/70 text-sm mt-2 font-serif">
          Family ↔ Dynasty 双架构桥接纽带
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5 mb-4">
            <h2 className="text-sm font-serif text-[var(--color-accent-gold)] font-bold mb-4 flex items-center gap-2">
              <span>👨‍👩‍👧‍👦</span> AI Family · 8 位家人
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {FAMILY_MEMBERS.map((fm) => {
                const isMapped = mappedFamilyIds.has(fm.id);
                const isHovered = hoveredFamily === fm.id;
                return (
                  <motion.div
                    key={fm.id}
                    onMouseEnter={() => setHoveredFamily(fm.id)}
                    onMouseLeave={() => setHoveredFamily(null)}
                    whileHover={{ scale: 1.03 }}
                    className={`bg-[var(--color-bg-primary)] border rounded-lg p-3 transition-all ${
                      isMapped
                        ? 'border-[var(--color-accent-gold)]/40'
                        : 'border-[var(--color-text-secondary)]/20 opacity-60'
                    } ${isHovered ? 'shadow-[0_0_15px_rgba(212,168,67,0.2)]' : ''}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{fm.icon}</span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-[var(--color-text-primary)] truncate">
                          {fm.name}
                        </div>
                        <div className="text-[9px] text-[var(--color-text-secondary)]">
                          {fm.role}
                        </div>
                      </div>
                      {isMapped && (
                        <span className="ml-auto text-[9px] text-[var(--color-accent-emerald)]">
                          已桥接
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-2 flex flex-col items-center justify-center relative py-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-[2px] bg-gradient-to-r from-[var(--color-accent-gold)]/20 via-[var(--color-accent-gold)] to-[var(--color-accent-gold)]/20" />
          </div>

          <div className="relative z-10 bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)] rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(212,168,67,0.2)]">
            <span className="text-2xl">🌉</span>
            <span className="text-[9px] text-[var(--color-accent-gold)] font-bold mt-0.5">
              天津桥
            </span>
            <span
              className={`text-[8px] mt-0.5 ${
                bridgeHealth > 80
                  ? 'text-[var(--color-accent-emerald)]'
                  : 'text-[var(--color-accent-amber)]'
              }`}
            >
              {bridgeHealth}%
            </span>
          </div>

          <div className="relative z-10 mt-4 text-center">
            <div className="text-xs text-[var(--color-accent-gold)] font-medium">
              {mode === 'family+dynasty'
                ? '双架构共治'
                : mode === 'family-only'
                  ? '家人自治'
                  : '朝堂独治'}
            </div>
            <div className="text-[10px] text-[var(--color-text-secondary)] mt-1">
              成功 {bridgeStats.successfulDispatches} · 失败 {bridgeStats.failedDispatches}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5 mb-4">
            <h2 className="text-sm font-serif text-[var(--color-accent-gold)] font-bold mb-4 flex items-center gap-2">
              <span>🏛️</span> AI Dynasty · 12 朝臣
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {DYNASTY_AGENTS.map((da) => {
                const isMapped = mappedDynastyIds.has(da.id);
                const isHovered = hoveredDynasty === da.id;
                return (
                  <motion.div
                    key={da.id}
                    onMouseEnter={() => setHoveredDynasty(da.id)}
                    onMouseLeave={() => setHoveredDynasty(null)}
                    whileHover={{ scale: 1.03 }}
                    className={`bg-[var(--color-bg-primary)] border rounded-lg p-3 transition-all ${
                      isMapped
                        ? 'border-[var(--color-accent-gold)]/40'
                        : 'border-[var(--color-text-secondary)]/20 opacity-60'
                    } ${isHovered ? 'shadow-[0_0_15px_rgba(212,168,67,0.2)]' : ''}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{da.icon}</span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-[var(--color-text-primary)] truncate">
                          {da.name}
                        </div>
                        <div className="text-[9px] text-[var(--color-text-secondary)]">
                          {da.role}
                        </div>
                      </div>
                      {isMapped && (
                        <span className="ml-auto text-[9px] text-[var(--color-accent-emerald)]">
                          已桥接
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5">
          <h2 className="text-sm font-serif text-[var(--color-accent-gold)] font-bold mb-4 flex items-center gap-2">
            <span>🔄</span> 桥接通道
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            {BRIDGE_ACTIONS.map((ba) => (
              <motion.div
                key={ba.id}
                whileHover={{ scale: 1.02 }}
                className={`bg-[var(--color-bg-primary)] border rounded-lg p-3 ${
                  ba.from === 'family'
                    ? 'border-[var(--color-accent-azure)]/30'
                    : ba.from === 'dynasty'
                      ? 'border-[var(--color-accent-gold)]/30'
                      : 'border-[var(--color-accent-emerald)]/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded ${
                      ba.from === 'family'
                        ? 'bg-[var(--color-accent-azure)]/15 text-[var(--color-accent-azure)]'
                        : ba.from === 'dynasty'
                          ? 'bg-[var(--color-accent-gold)]/15 text-[var(--color-accent-gold)]'
                          : 'bg-[var(--color-accent-emerald)]/15 text-[var(--color-accent-emerald)]'
                    }`}
                  >
                    {ba.from === 'both'
                      ? '双向'
                      : ba.from === 'family'
                        ? 'Family→Dynasty'
                        : 'Dynasty→Family'}
                  </span>
                </div>
                <h3 className="text-xs font-medium text-[var(--color-text-primary)]">
                  {ba.action}
                </h3>
                <p className="text-[10px] text-[var(--color-text-secondary)] mt-1">{ba.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5">
          <h2 className="text-sm font-serif text-[var(--color-accent-gold)] font-bold mb-4 flex items-center gap-2">
            <span>🔗</span> 活跃映射{' '}
            <span className="text-[10px] font-normal text-[var(--color-text-secondary)]">
              ({mappings.length} 条)
            </span>
          </h2>
          {mappings.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-[var(--color-text-secondary)] text-xs">
              暂无活跃映射
            </div>
          ) : (
            <div className="space-y-2">
              {mappings.map((m, idx) => {
                const fm = FAMILY_MEMBERS.find((f) => f.id === m.familyMember);
                const da = DYNASTY_AGENTS.find((d) => d.id === m.dynastyAgent);
                return (
                  <motion.div
                    key={`${m.familyMember}-${m.dynastyAgent}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)]/15 rounded-lg p-3 flex items-center gap-3"
                  >
                    <span className="text-lg shrink-0">{fm?.icon ?? '❓'}</span>
                    <span className="text-xs text-[var(--color-text-primary)] font-medium truncate">
                      {fm?.name ?? m.familyMember}
                    </span>
                    <span className="text-[var(--color-accent-gold)] text-[10px] shrink-0">⟷</span>
                    <span className="text-lg shrink-0">{da?.icon ?? '❓'}</span>
                    <span className="text-xs text-[var(--color-text-primary)] font-medium truncate">
                      {da?.name ?? m.dynastyAgent}
                    </span>
                    <span className="ml-auto text-[9px] text-[var(--color-text-secondary)]/70 shrink-0">
                      {m.skillCategories?.join(' · ') ?? ''}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
