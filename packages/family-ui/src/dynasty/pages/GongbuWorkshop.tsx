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
import { useWorkflow } from '../store/DynastyWorkflowContext.js';

interface WorkflowTemplate {
  id: string;
  name: string;
  category: string;
  desc: string;
  steps: string[];
  icon: string;
  dept: string;
}

const TEMPLATES: WorkflowTemplate[] = [
  {
    id: 't1',
    name: '标准旨意',
    category: '治理',
    desc: '完整的旨意创建→审议→派发→归档流程',
    icon: '📜',
    dept: '中书省',
    steps: ['拟旨', '审议', '签押', '派发', '执行', '回奏', '归档'],
  },
  {
    id: 't2',
    name: '紧急敕令',
    category: '警世',
    desc: '跳过审议环节直达执行的快速通道',
    icon: '⚡',
    dept: '尚书省',
    steps: ['拟旨', '派发', '执行', '回奏'],
  },
  {
    id: 't3',
    name: '跨部协作文书',
    category: '革新',
    desc: '涉及多部门协同的复杂任务流程',
    icon: '🤝',
    dept: '六部',
    steps: ['拟旨', '审议', '签押', '派发', '分办', '汇审', '归档'],
  },
  {
    id: 't4',
    name: '监察审计案',
    category: '警世',
    desc: '刑部主导的专项审计与监察流程',
    icon: '🔍',
    dept: '刑部',
    steps: ['立案', '调查', '审议', '判决', '执行', '归档'],
  },
  {
    id: 't5',
    name: '技能发布',
    category: '革新',
    desc: '新 Skill 的注册、测试、发布流程',
    icon: '🚀',
    dept: '工部',
    steps: ['提案', '评审', '开发', '测试', '发布', '归档'],
  },
  {
    id: 't6',
    name: '人事任免',
    category: '治理',
    desc: '吏部主导的 Agent 角色变更流程',
    icon: '👲',
    dept: '吏部',
    steps: ['提名', '考核', '审议', '任命', '公告'],
  },
];

export function GongbuWorkshop(): React.ReactElement {
  const { state, dispatch } = useWorkflow();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'templates' | 'pipeline' | 'log'>('templates');
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);

  const _selected = selectedTemplate ? TEMPLATES.find((t) => t.id === selectedTemplate) : null;
  const previewTpl = previewTemplate ? TEMPLATES.find((t) => t.id === previewTemplate) : null;

  const pipelineStats = useMemo(() => {
    const total = state.edicts.length;
    const completed = state.edicts.filter((e) => e.status === '已办结').length;
    const inProgress = state.edicts.filter((e) => e.status === '执行中').length;
    const pending = total - completed - inProgress;
    return { total, completed, inProgress, pending };
  }, [state.edicts]);

  return (
    <div className="max-w-[1200px] mx-auto pt-8 px-6 min-h-[calc(100vh-100px)]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-serif text-[var(--color-accent-gold)] tracking-widest drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
          门下省 · 工部作坊
        </h1>
        <p className="text-[var(--color-accent-gold)]/70 text-sm mt-2 font-serif">
          百工造作 · 律令格式
        </p>
      </div>

      <div className="flex gap-2 mb-6">
        {(['templates', 'pipeline', 'log'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)]'
                : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
            }`}
          >
            {tab === 'templates' ? '工作流模板' : tab === 'pipeline' ? '流水线' : '日志'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'templates' && (
          <motion.div
            key="templates"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEMPLATES.map((tpl, idx) => {
                const isSelected = selectedTemplate === tpl.id;
                return (
                  <motion.div
                    key={tpl.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSelectedTemplate(isSelected ? null : tpl.id)}
                    className={`bg-[var(--color-bg-secondary)] border rounded-lg p-5 cursor-pointer transition-all hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[var(--color-accent-gold)] shadow-[0_0_15px_rgba(212,168,67,0.2)]'
                        : 'border-[var(--color-accent-gold)]/20 hover:border-[var(--color-accent-gold)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{tpl.icon}</span>
                      <div>
                        <h3 className="font-serif text-sm font-bold text-[var(--color-text-primary)]">
                          {tpl.name}
                        </h3>
                        <span className="text-[10px] text-[var(--color-accent-gold)]">
                          {tpl.category} · {tpl.dept}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)] mb-3">{tpl.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tpl.steps.map((step) => (
                        <span
                          key={step}
                          className="text-[9px] px-2 py-0.5 rounded bg-[var(--color-bg-primary)] text-[var(--color-accent-gold)]/80 border border-[var(--color-accent-gold)]/20"
                        >
                          {step}
                        </span>
                      ))}
                    </div>
                    {isSelected && (
                      <div className="mt-4 flex gap-2">
                        <motion.button
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch({
                              type: 'CREATE_EDICT',
                              payload: { title: tpl.name, content: tpl.desc, type: '敕书' },
                            });
                            setSelectedTemplate(null);
                            setActiveTab('pipeline');
                          }}
                          className="flex-1 py-2 text-xs bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] rounded hover:bg-[#E5C158] transition-colors"
                        >
                          以此模板创建
                        </motion.button>
                        <motion.button
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewTemplate(tpl.id);
                          }}
                          className="py-2 px-3 text-xs bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] border border-[var(--color-accent-gold)]/20 rounded hover:border-[var(--color-accent-gold)]/50 transition-colors"
                        >
                          👁 预览
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'pipeline' && (
          <motion.div
            key="pipeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/20 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="text-2xl font-mono text-[var(--color-text-primary)]">
                    {pipelineStats.total}
                  </div>
                  <div className="text-[10px] text-[var(--color-text-secondary)] mt-1">总数</div>
                </div>
                <div className="w-px h-10 bg-[var(--color-accent-gold)]/20" />
                <div className="text-center">
                  <div className="text-2xl font-mono text-[var(--color-accent-amber)]">
                    {pipelineStats.pending}
                  </div>
                  <div className="text-[10px] text-[var(--color-text-secondary)] mt-1">待处理</div>
                </div>
                <div className="w-px h-10 bg-[var(--color-accent-gold)]/20" />
                <div className="text-center">
                  <div className="text-2xl font-mono text-[var(--color-accent-azure)]">
                    {pipelineStats.inProgress}
                  </div>
                  <div className="text-[10px] text-[var(--color-text-secondary)] mt-1">执行中</div>
                </div>
                <div className="w-px h-10 bg-[var(--color-accent-gold)]/20" />
                <div className="text-center">
                  <div className="text-2xl font-mono text-[var(--color-accent-emerald)]">
                    {pipelineStats.completed}
                  </div>
                  <div className="text-[10px] text-[var(--color-text-secondary)] mt-1">已完成</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {state.edicts.map((edict, idx) => {
                const flowSteps =
                  TEMPLATES.find((t) => edict.title.startsWith(t.name))?.steps ??
                  TEMPLATES[0]!.steps;
                const currentStepIdx =
                  edict.status === '已办结'
                    ? flowSteps.length - 1
                    : edict.status === '执行中'
                      ? Math.min(3, flowSteps.length - 2)
                      : edict.status === '待派发'
                        ? 2
                        : edict.status === '待审议'
                          ? 1
                          : 0;

                return (
                  <motion.div
                    key={edict.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/15 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-serif text-sm font-bold text-[var(--color-text-primary)]">
                          {edict.title}
                        </h3>
                        <span className="text-[10px] text-[var(--color-text-secondary)]">
                          {edict.type} · {new Date(edict.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded ${
                          edict.status === '已办结'
                            ? 'bg-[var(--color-accent-emerald)]/15 text-[var(--color-accent-emerald)]'
                            : edict.status === '执行中'
                              ? 'bg-[var(--color-accent-azure)]/15 text-[var(--color-accent-azure)]'
                              : 'bg-[var(--color-accent-amber)]/15 text-[var(--color-accent-amber)]'
                        }`}
                      >
                        {edict.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                      {flowSteps.map((step, si) => (
                        <React.Fragment key={step}>
                          <div
                            className={`shrink-0 text-[9px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${
                              si < currentStepIdx
                                ? 'bg-[var(--color-accent-emerald)]/20 text-[var(--color-accent-emerald)] border border-[var(--color-accent-emerald)]/30'
                                : si === currentStepIdx
                                  ? 'bg-[var(--color-accent-gold)]/20 text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)]/40 animate-pulse'
                                  : 'bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]/60 border border-[var(--color-accent-gold)]/10'
                            }`}
                          >
                            {step}
                          </div>
                          {si < flowSteps.length - 1 && (
                            <span className="shrink-0 text-[var(--color-text-secondary)]/30 text-[8px]">
                              ▸
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'log' && (
          <motion.div
            key="log"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="space-y-2">
              {state.history.length === 0 ? (
                <div className="flex items-center justify-center h-48 text-[var(--color-text-secondary)] text-sm">
                  暂无操作日志
                </div>
              ) : (
                state.history.map((log, idx) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/10 rounded-lg p-3 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--color-accent-gold)]/10 flex items-center justify-center text-xs shrink-0 mt-0.5">
                      {log.action === '拟旨' ? '📝' : log.action === '盖玺' ? '🔏' : '🔄'}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[var(--color-accent-gold)] font-medium">
                          {log.operator}
                        </span>
                        <span className="text-[var(--color-text-secondary)]">{log.action}</span>
                      </div>
                      <p className="text-[11px] text-[var(--color-text-secondary)]/80 mt-0.5">
                        {log.details}
                      </p>
                      <p className="text-[9px] text-[var(--color-text-secondary)]/50 mt-0.5">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {previewTpl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPreviewTemplate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--color-bg-secondary)] border border-[var(--color-accent-gold)]/30 rounded-xl p-6 max-w-lg w-full mx-4 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{previewTpl.icon}</span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-text-primary)]">
                    {previewTpl.name}
                  </h3>
                  <span className="text-xs text-[var(--color-accent-gold)]">
                    {previewTpl.category} · {previewTpl.dept}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] text-lg"
              >
                &times;
              </button>
            </div>

            <p className="text-sm text-[var(--color-text-secondary)] mb-5">{previewTpl.desc}</p>

            <h4 className="text-xs font-serif text-[var(--color-accent-gold)] font-bold mb-3">
              流程步骤
            </h4>
            <div className="flex flex-wrap gap-2 mb-5">
              {previewTpl.steps.map((step, si) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)]/15">
                    <span className="text-[9px] text-[var(--color-accent-gold)]/60 font-mono">
                      #{si + 1}
                    </span>
                    <span className="text-xs text-[var(--color-text-primary)]">{step}</span>
                  </div>
                  {si < previewTpl.steps.length - 1 && (
                    <span className="text-[var(--color-accent-gold)]/30 text-[10px]">→</span>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-[var(--color-bg-primary)] border border-[var(--color-accent-gold)]/10 rounded-lg p-3 mb-5">
              <h4 className="text-[10px] text-[var(--color-text-secondary)] mb-2 font-medium">
                流程说明
              </h4>
              <p className="text-xs text-[var(--color-text-primary)]/80 leading-relaxed">
                {previewTpl.name} 流程共包含{' '}
                <strong className="text-[var(--color-accent-gold)]">
                  {previewTpl.steps.length}
                </strong>{' '}
                个步骤， 由{' '}
                <strong className="text-[var(--color-accent-gold)]">{previewTpl.dept}</strong>{' '}
                主导执行。 适用于 {previewTpl.category} 类场景。
              </p>
            </div>

            <button
              onClick={() => {
                dispatch({
                  type: 'CREATE_EDICT',
                  payload: { title: previewTpl.name, content: previewTpl.desc, type: '敕书' },
                });
                setPreviewTemplate(null);
                setActiveTab('pipeline');
              }}
              className="w-full py-2.5 text-sm bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] rounded-lg hover:bg-[#E5C158] transition-colors"
            >
              以此模板创建敕书
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
