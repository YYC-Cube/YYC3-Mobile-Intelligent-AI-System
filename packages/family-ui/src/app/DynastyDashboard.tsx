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

import React, { useState, useEffect } from 'react';
import { DynastyDashboardBinding } from '../family-bindings/DynastyDashboardBinding.js';
import type { DynastyDashboardState } from '../family-bindings/DynastyDashboardBinding.js';
import type { TaskReceipt } from '@yyc3/dynasty-bridge';

export interface DynastyDashboardProps {
  binding: DynastyDashboardBinding;
}

const STATUS_LABELS: Record<string, string> = {
  queued: '排队中',
  dispatched: '已派发',
  completed: '已完成',
  failed: '失败',
};

const STATUS_COLORS: Record<string, string> = {
  queued: '#ff9800',
  dispatched: '#2196f3',
  completed: '#4caf50',
  failed: '#f44336',
};

const MODE_LABELS: Record<string, string> = {
  'family-only': '仅家族',
  'dynasty-only': '仅朝廷',
  'family+dynasty': '双架构',
};

export const DynastyDashboard: React.FC<DynastyDashboardProps> = ({ binding }) => {
  const [state, setState] = useState<DynastyDashboardState>(binding.getState());

  useEffect(() => {
    setState(binding.getState());
    const unsub = binding.onStateChange((s) => {
      setState(s);
    });
    return unsub;
  }, [binding]);

  return React.createElement(
    'div',
    {
      className: 'dynasty-dashboard',
      'data-testid': 'dynasty-dashboard',
      style: {
        padding: '24px',
        backgroundColor: '#1a1a2e',
        color: '#e0e0e0',
        borderRadius: '12px',
        minHeight: '400px',
      },
    },
    React.createElement(
      'h2',
      {
        style: { textAlign: 'center', color: '#ffd700', marginBottom: '24px' },
      },
      '🏛️ 朝堂总览',
    ),
    React.createElement(
      'div',
      {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '24px',
        },
      },
      React.createElement(StatCard, {
        title: '运行模式',
        value: MODE_LABELS[state.mode] ?? state.mode,
        color: state.mode === 'family+dynasty' ? '#ffd700' : '#4fc3f7',
      }),
      React.createElement(StatCard, {
        title: '在线官员',
        value: state.officialsOnline,
        color: '#4caf50',
      }),
      React.createElement(StatCard, {
        title: '总任务数',
        value: state.orchestratorStats?.totalTasks ?? 0,
        color: '#2196f3',
      }),
      React.createElement(StatCard, {
        title: '桥接状态',
        value: state.isBridgeActive ? '活跃' : '未激活',
        color: state.isBridgeActive ? '#4caf50' : '#757575',
      }),
    ),
    React.createElement(
      'div',
      {
        style: {
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
        },
      },
      React.createElement(TaskList, {
        title: '📋 最近任务',
        tasks: state.recentTasks,
      }),
      React.createElement(MappingList, {
        title: '🌉 架构映射',
        mappings: state.mappings,
      }),
    ),
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, color }) => {
  return React.createElement(
    'div',
    {
      style: {
        backgroundColor: '#16213e',
        borderRadius: '8px',
        padding: '16px',
        textAlign: 'center',
        border: `1px solid ${color}40`,
      },
    },
    React.createElement(
      'div',
      { style: { fontSize: '0.85em', color: '#999', marginBottom: '4px' } },
      title,
    ),
    React.createElement(
      'div',
      { style: { fontSize: '1.5em', fontWeight: 'bold', color } },
      String(value),
    ),
  );
};

interface TaskListProps {
  title: string;
  tasks: TaskReceipt[];
}

const TaskList: React.FC<TaskListProps> = ({ title, tasks }) => {
  return React.createElement(
    'div',
    {
      style: { backgroundColor: '#16213e', borderRadius: '8px', padding: '16px' },
    },
    React.createElement('h4', { style: { color: '#ffd700', marginBottom: '12px' } }, title),
    tasks.length === 0
      ? React.createElement('div', { style: { color: '#666', textAlign: 'center' } }, '暂无任务')
      : React.createElement(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
          ...tasks.slice(0, 10).map((task) =>
            React.createElement(
              'div',
              {
                key: task.id,
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  backgroundColor: '#0f3460',
                  fontSize: '0.85em',
                },
              },
              React.createElement('span', null, task.id.substring(0, 20)),
              React.createElement(
                'span',
                {
                  style: {
                    color: STATUS_COLORS[task.status],
                    fontSize: '0.85em',
                  },
                },
                STATUS_LABELS[task.status] ?? task.status,
              ),
            ),
          ),
        ),
  );
};

interface MappingListProps {
  title: string;
  mappings: Array<{ familyMember: string; dynastyAgent: string; skillCategories: string[] }>;
}

const MappingList: React.FC<MappingListProps> = ({ title, mappings }) => {
  return React.createElement(
    'div',
    {
      style: { backgroundColor: '#16213e', borderRadius: '8px', padding: '16px' },
    },
    React.createElement('h4', { style: { color: '#ffd700', marginBottom: '12px' } }, title),
    React.createElement(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
      ...mappings.map((m, i) =>
        React.createElement(
          'div',
          {
            key: i,
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '4px 8px',
              borderRadius: '4px',
              backgroundColor: '#0f3460',
              fontSize: '0.85em',
            },
          },
          React.createElement('span', null, m.familyMember),
          React.createElement('span', { style: { color: '#ffd700' } }, '↔'),
          React.createElement('span', null, m.dynastyAgent),
        ),
      ),
    ),
  );
};
