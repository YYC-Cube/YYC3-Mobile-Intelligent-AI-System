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
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useWorkflow, type HistoryLog } from '../store/DynastyWorkflowContext.js';
import { BambooIcon, EdictIcon } from '../components/ui/DynastyIcons.js';
import { ImperialEdict } from '../components/ui/ImperialEdict.js';

export function ArchiveBoard(): React.ReactElement {
  const { state } = useWorkflow();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const completedEdicts = state.edicts.filter((e) => e.status === '已办结');
  const selectedEdict = state.edicts.find((e) => e.id === selectedId);

  const historyByEdict = state.history.reduce(
    (acc, log) => {
      if (!acc[log.edictId]) acc[log.edictId] = [];
      acc[log.edictId].push(log);
      return acc;
    },
    {} as Record<string, HistoryLog[]>,
  );

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-6 flex flex-col h-[calc(100vh-100px)]">
      <div className="flex justify-between items-end mb-6 border-b border-[var(--color-accent-gold)]/20 pb-4 shrink-0">
        <div>
          <h2 className="text-2xl font-serif text-[var(--color-accent-gold)] mb-2 flex items-center gap-2">
            <BambooIcon className="w-6 h-6" /> 定鼎门 · 奏折阁
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            查看已办结任务的完整流转回溯与史料归档
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/ai-family/dynasty/edict')}
            className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)]/50 font-medium text-sm rounded hover:bg-[var(--color-accent-gold)]/20 transition-colors"
          >
            返回旨意工坊
          </button>
        </div>
      </div>

      {completedEdicts.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-[var(--color-text-secondary)]">
          <BambooIcon className="w-16 h-16 mb-4 opacity-20" />
          <p className="font-serif text-lg">尚无已归档的奏折</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-6">
          {completedEdicts.map((edict, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={edict.id}
              className="bg-[#1A142A] border border-[var(--color-accent-gold)]/30 rounded-lg p-6 flex gap-8"
            >
              <div className="w-[300px] shrink-0 border-r border-[var(--color-text-secondary)]/20 pr-6 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-[var(--color-accent-gold)]/20 text-[var(--color-accent-gold)] flex items-center gap-1 w-fit">
                    <EdictIcon className="w-3 h-3" /> {edict.type}
                  </span>
                  <span className="font-mono text-[var(--color-text-secondary)] text-xs">
                    #{edict.id.split('-')[1]}
                  </span>
                </div>
                <h3 className="text-xl font-serif text-[var(--color-text-primary)] mb-4">
                  {edict.title}
                </h3>
                <div className="mt-auto">
                  <button
                    onClick={() => setSelectedId(edict.id)}
                    className="w-full px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] text-sm border border-[var(--color-text-secondary)]/50 rounded hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)] transition-colors"
                  >
                    查阅原文
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-serif text-[#8B5A2B] mb-4">全链路流转回溯</h4>
                <div className="relative">
                  <div className="absolute top-2 bottom-2 left-2 w-px bg-[var(--color-accent-gold)]/20"></div>
                  <div className="space-y-4">
                    {(historyByEdict[edict.id] || [])
                      .sort(
                        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
                      )
                      .map((log) => (
                        <div key={log.id} className="relative pl-8 flex gap-4 items-start">
                          <div className="absolute left-[3px] top-1.5 w-2 h-2 rounded-full bg-[#1A142A] border border-[var(--color-accent-gold)]"></div>
                          <div className="font-mono text-xs text-[var(--color-text-secondary)] pt-0.5 w-[60px] shrink-0">
                            {new Date(log.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[var(--color-accent-gold)] font-medium text-sm">
                                {log.action}
                              </span>
                              <span className="text-xs text-[var(--color-text-secondary)]">
                                by {log.operator}
                              </span>
                            </div>
                            <div className="text-sm text-[var(--color-text-primary)]">
                              {log.details}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {selectedEdict && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0614]/85 backdrop-blur-sm">
          <ImperialEdict
            title={selectedEdict.title}
            type={selectedEdict.type}
            content={selectedEdict.content}
            onClose={() => setSelectedId(null)}
          />
        </div>
      )}
    </div>
  );
}
