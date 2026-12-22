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

import React, { useState, useEffect, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { motion } from 'motion/react';
import { useDynastyRuntime } from '../store/DynastyRuntimeContext.js';

const SHICHEN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export function TaishiMonitor(): React.ReactElement {
  const [currentTime, setCurrentTime] = useState('永熙三年·午时三刻');
  const { stats, bridgeStats, receipts, mode } = useDynastyRuntime();

  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentTime(
        `永熙三年·${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`,
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const lineData = useMemo(() => {
    const completed = receipts.filter((r) => r.status === 'completed').length;
    const failed = receipts.filter((r) => r.status === 'failed').length;
    const baseCreate = Math.max(5, Math.round(stats.totalTasks / 12));
    const baseComplete = Math.max(3, Math.round(completed / 12));
    const baseReject = Math.max(0, Math.round(failed / 12));

    return SHICHEN.map((s, i) => ({
      name: s,
      创建: baseCreate + Math.max(0, Math.round(Math.sin(i) * 5)),
      办结: baseComplete + Math.max(0, Math.round(Math.cos(i) * 4)),
      封驳: baseReject + Math.max(0, Math.round(Math.sin(i + 3) * 2)),
    }));
  }, [stats.totalTasks, receipts]);

  const radarData = useMemo(() => {
    const total = Math.max(1, stats.totalTasks);
    return [
      {
        subject: '户部',
        A: Math.min(5, Math.round((stats.dynastyTasks / total) * 10) / 2 + 1),
        fullMark: 5,
      },
      {
        subject: '礼部',
        A: Math.min(5, Math.round((stats.familyTasks / total) * 10) / 2 + 0.5),
        fullMark: 5,
      },
      {
        subject: '兵部',
        A: Math.min(5, Math.round((stats.bridgeTasks / total) * 10) / 2 + 1),
        fullMark: 5,
      },
      {
        subject: '刑部',
        A: Math.min(
          5,
          Math.round(
            (bridgeStats.failedDispatches / Math.max(1, bridgeStats.totalDispatches)) * 10,
          ) /
            2 +
            1,
        ),
        fullMark: 5,
      },
      {
        subject: '工部',
        A: Math.min(
          5,
          Math.round((stats.activeEdicts / Math.max(1, stats.totalTasks)) * 10) / 2 + 1,
        ),
        fullMark: 5,
      },
      {
        subject: '吏部',
        A: Math.min(5, Math.round((bridgeStats.mappings / 8) * 10) / 2),
        fullMark: 5,
      },
    ];
  }, [stats, bridgeStats]);

  const healthScore = Math.max(
    0,
    Math.min(100, 100 - bridgeStats.failedDispatches * 10 - stats.totalTasks * 0.5),
  );
  const uptimeDays = Math.floor(stats.uptime / (1000 * 60 * 60 * 24));
  const uptimeHours = Math.floor((stats.uptime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  const events = useMemo(() => {
    const list: {
      id: number;
      time: string;
      type: string;
      text: string;
      color: string;
      icon: string;
    }[] = [
      {
        id: 1,
        time: '实时',
        type: '祥瑞',
        text: `当前运行模式：${mode === 'family+dynasty' ? '双架构共治' : mode === 'dynasty-only' ? '朝堂独治' : '家人自治'}`,
        color: 'text-[var(--color-accent-emerald)]',
        icon: '🌟',
      },
      {
        id: 2,
        time: '实时',
        type: '日表',
        text: `累计任务 ${stats.totalTasks}，活跃旨意 ${stats.activeEdicts}`,
        color: 'text-[var(--color-accent-azure)]',
        icon: '📊',
      },
    ];

    if (bridgeStats.failedDispatches > 0) {
      list.push({
        id: 3,
        time: '实时',
        type: '灾异',
        text: `桥接派发失败 ${bridgeStats.failedDispatches} 次`,
        color: 'text-[var(--color-accent-vermillion)]',
        icon: '🔥',
      });
    }
    if (stats.bridgeTasks > 0) {
      list.push({
        id: 4,
        time: '实时',
        type: '祥瑞',
        text: `双桥协同任务 ${stats.bridgeTasks} 个`,
        color: 'text-[var(--color-accent-emerald)]',
        icon: '🌟',
      });
    }
    if (receipts.some((r) => r.status === 'queued')) {
      list.push({
        id: 5,
        time: '实时',
        type: '异象',
        text: `队列中任务 ${receipts.filter((r) => r.status === 'queued').length} 个`,
        color: 'text-[var(--color-accent-amber)]',
        icon: '⚠️',
      });
    }
    return list;
  }, [stats, bridgeStats, receipts, mode]);

  return (
    <div className="max-w-[1200px] mx-auto pt-6 px-6 pb-12">
      <div className="flex justify-between items-end mb-8 border-b border-[var(--color-accent-gold)]/20 pb-4">
        <div>
          <h2 className="text-3xl font-serif text-[var(--color-accent-gold)] mb-2 tracking-widest drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
            太 史 监 候
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] font-serif">
            观星辰之变 · 察万象之机
          </p>
        </div>
        <div className="text-right">
          <div className="font-mono text-[var(--color-accent-gold)] text-lg mb-1">
            {currentTime}
          </div>
          <div className="text-[10px] text-[var(--color-accent-emerald)] flex items-center justify-end gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-emerald)] animate-pulse"></span>
            每 30 秒观星一次
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          {
            title: '紫微星',
            subtitle: 'System Health',
            val: `${Math.round(healthScore)}%`,
            stat: healthScore > 80 ? '正常运行' : healthScore > 50 ? '需要关注' : '异常告警',
            color:
              healthScore > 80
                ? 'text-[var(--color-accent-emerald)]'
                : healthScore > 50
                  ? 'text-[var(--color-accent-amber)]'
                  : 'text-[var(--color-accent-vermillion)]',
            bar:
              healthScore > 80
                ? 'bg-[var(--color-accent-emerald)]'
                : healthScore > 50
                  ? 'bg-[var(--color-accent-amber)]'
                  : 'bg-[var(--color-accent-vermillion)]',
          },
          {
            title: '北斗七星',
            subtitle: 'Active Tasks',
            val: `${stats.totalTasks} active`,
            stat: `${stats.dynastyTasks} dynasty · ${stats.familyTasks} family`,
            color: 'text-[var(--color-accent-amber)]',
            bar: 'bg-[var(--color-accent-amber)]',
          },
          {
            title: '太阴星',
            subtitle: 'Uptime',
            val: `${uptimeDays}d ${uptimeHours}h`,
            stat: 'since 启动',
            color: 'text-[var(--color-accent-azure)]',
            bar: 'bg-[var(--color-accent-azure)]',
          },
        ].map((kpi, i) => (
          <div
            key={i}
            className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-serif text-[var(--color-text-primary)]">{kpi.title}</h3>
                <span className="text-[10px] text-[var(--color-text-secondary)]">
                  {kpi.subtitle}
                </span>
              </div>
            </div>
            <div className={`text-2xl font-mono ${kpi.color} mb-2`}>{kpi.val}</div>
            <div className="flex items-center justify-between text-xs">
              <span className={kpi.color}>{kpi.stat}</span>
              <div className="w-24 h-1.5 bg-[var(--color-bg-primary)] rounded-full overflow-hidden">
                <div
                  className={`h-full ${kpi.bar}`}
                  style={{ width: `${Math.min(100, Math.max(10, healthScore))}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5">
          <h3 className="font-serif text-[var(--color-accent-gold)] mb-4">时辰流转 · 旨意处理量</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-bg-tertiary)" />
                <XAxis
                  dataKey="name"
                  stroke="var(--color-text-secondary)"
                  tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
                />
                <YAxis
                  stroke="var(--color-text-secondary)"
                  tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-accent-gold)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="创建"
                  stroke="var(--color-accent-gold)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="办结"
                  stroke="var(--color-accent-emerald)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="封驳"
                  stroke="var(--color-accent-vermillion)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5">
          <h3 className="font-serif text-[var(--color-accent-gold)] mb-4">六部负荷 · 星象雷达</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="var(--color-bg-tertiary)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                <Radar
                  name="负荷"
                  dataKey="A"
                  stroke="var(--color-accent-gold)"
                  fill="var(--color-accent-gold)"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-5">
        <h3 className="font-serif text-[var(--color-accent-gold)] mb-4">近日天象</h3>
        <div className="space-y-3">
          {events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 p-3 rounded bg-[var(--color-bg-primary)] border border-[var(--color-bg-tertiary)]"
            >
              <span className="text-lg">{event.icon}</span>
              <div className="flex-1">
                <div className={`text-sm font-medium ${event.color}`}>{event.type}</div>
                <div className="text-xs text-[var(--color-text-secondary)]">{event.text}</div>
              </div>
              <div className="text-xs text-[var(--color-text-secondary)] font-mono">
                {event.time}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
