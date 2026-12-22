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
import { motion, AnimatePresence } from 'motion/react';
import { useWorkflow, type Edict, type EdictStatus } from '../store/DynastyWorkflowContext.js';
import { useDrag, useDrop } from 'react-dnd';
import { EdictIcon, BambooIcon, FishTokenIcon } from '../components/ui/DynastyIcons.js';
import { ImperialEdict } from '../components/ui/ImperialEdict.js';
import { ImperialSeal } from '../components/ui/ImperialSeal.js';

const COLUMNS: { id: EdictStatus; label: string; min: string }[] = [
  { id: '待承旨', label: '天堂 (待承旨)', min: '天' },
  { id: '待草拟', label: '中书 (待草拟)', min: '中' },
  { id: '待审议', label: '门下 (待审议)', min: '门' },
  { id: '待派发', label: '尚书 (待派发)', min: '尚' },
  { id: '执行中', label: '六部 (执行中)', min: '部' },
  { id: '待回奏', label: '六部 (待回奏)', min: '奏' },
  { id: '已办结', label: '定鼎门 (已办结)', min: '结' },
];

export function EdictBoard(): React.ReactElement {
  const { state, dispatch } = useWorkflow();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [isDrafting, setIsDrafting] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState('');
  const [draftContent, setDraftContent] = React.useState('');
  const [draftType, setDraftType] = React.useState<'制书' | '敕书' | '敕牒'>('敕书');

  const selectedEdict = state.edicts.find((e) => e.id === selectedId);

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftContent.trim()) return;
    dispatch({
      type: 'CREATE_EDICT',
      payload: { title: draftTitle, content: draftContent, type: draftType },
    });
    setIsDrafting(false);
    setDraftTitle('');
    setDraftContent('');
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 pt-6 flex flex-col h-[calc(100vh-100px)]">
      <div className="flex justify-between items-end mb-6 border-b border-[var(--color-accent-gold)]/20 pb-4 shrink-0">
        <div>
          <h2 className="text-2xl font-serif text-[var(--color-accent-gold)] mb-2 flex items-center gap-2">
            <BambooIcon className="w-6 h-6" /> 旨意工坊
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            拖拽敕令进行节点流转，模拟三省六部真实审批链路
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/ai-family/dynasty/archive')}
            className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-text-secondary)]/50 font-medium text-sm rounded hover:border-[var(--color-accent-gold)] transition-colors"
          >
            奏折阁 (史料)
          </button>
          <button
            onClick={() => setIsDrafting(true)}
            className="px-4 py-2 bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] font-medium text-sm rounded hover:bg-[#E5C158] transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)]"
          >
            + 拟定新旨
          </button>
          <button
            onClick={() => navigate('/ai-family/dynasty/court')}
            className="px-4 py-2 bg-[var(--color-bg-primary)] text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)] font-medium text-sm rounded hover:bg-[var(--color-accent-gold)]/10 transition-colors"
          >
            返回朝堂
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            column={col}
            edicts={state.edicts.filter((e) => e.status === col.id)}
            onSelect={setSelectedId}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedEdict && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0614]/85 backdrop-blur-sm">
            <ImperialEdict
              title={selectedEdict.title}
              type={selectedEdict.type}
              content={selectedEdict.content}
              onClose={() => setSelectedId(null)}
            >
              <WorkflowActions edict={selectedEdict} />
            </ImperialEdict>
          </div>
        )}

        {isDrafting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0614]/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1A142A] border border-[var(--color-accent-gold)]/50 rounded-lg p-8 w-full max-w-lg shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-accent-gold)] to-transparent"></div>
              <h3 className="text-2xl font-serif text-[var(--color-accent-gold)] mb-6 text-center">
                拟定新旨
              </h3>

              <form onSubmit={handleDraftSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-[#8B5A2B] mb-2 font-serif">旨意类型</label>
                  <div className="flex gap-4">
                    {['制书', '敕书', '敕牒'].map((t) => (
                      <label
                        key={t}
                        className="flex items-center gap-2 text-[var(--color-text-primary)] cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="type"
                          value={t}
                          checked={draftType === t}
                          onChange={(e) => setDraftType(e.target.value as '制书' | '敕书' | '敕牒')}
                          className="accent-[var(--color-accent-gold)] bg-transparent"
                        />
                        <span className={draftType === t ? 'text-[var(--color-accent-gold)]' : ''}>
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#8B5A2B] mb-2 font-serif">
                    主旨（标题）
                  </label>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-text-secondary)]/50 rounded px-4 py-2 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors"
                    placeholder="例如：调拨户部银两支援前线"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#8B5A2B] mb-2 font-serif">
                    内容（详情）
                  </label>
                  <textarea
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-text-secondary)]/50 rounded px-4 py-2 text-[var(--color-text-primary)] h-32 focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors resize-none"
                    placeholder="输入具体旨意要求..."
                  />
                </div>

                <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-[var(--color-text-secondary)]/30">
                  <button
                    type="button"
                    onClick={() => setIsDrafting(false)}
                    className="px-6 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    disabled={!draftTitle.trim() || !draftContent.trim()}
                    className="px-8 py-2 bg-[var(--color-accent-vermillion)] text-[var(--color-text-primary)] font-serif tracking-widest rounded shadow-lg hover:bg-[#A01A04] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    降旨
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function KanbanColumn({
  column,
  edicts,
  onSelect,
}: {
  column: { id: EdictStatus; label: string; min: string };
  edicts: Edict[];
  onSelect: (id: string) => void;
}) {
  const { dispatch } = useWorkflow();

  const [{ isOver }, dropRef] = useDrop({
    accept: 'EDICT',
    drop: (item: { id: string }) => {
      dispatch({
        type: 'UPDATE_EDICT_STATUS',
        payload: { id: item.id, status: column.id, operator: '操作员' },
      });
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={dropRef as unknown as React.LegacyRef<HTMLDivElement>}
      className={`w-[280px] shrink-0 flex flex-col bg-[#1A142A] border rounded-lg overflow-hidden transition-colors ${isOver ? 'border-[var(--color-accent-gold)]' : 'border-[var(--color-bg-secondary)]'}`}
    >
      <div className="bg-[var(--color-bg-secondary)] px-4 py-3 border-b border-[var(--color-bg-primary)] flex items-center justify-between">
        <span className="font-serif text-[var(--color-accent-gold)] text-sm">{column.label}</span>
        <span className="bg-[var(--color-bg-primary)] text-[#8B5A2B] text-xs px-2 py-0.5 rounded font-mono">
          {edicts.length}
        </span>
      </div>
      <div className="flex-1 p-3 overflow-y-auto space-y-3">
        {edicts.map((e) => (
          <EdictCard key={e.id} edict={e} onClick={() => onSelect(e.id)} />
        ))}
      </div>
    </div>
  );
}

function EdictCard({ edict, onClick }: { edict: Edict; onClick: () => void }) {
  const [{ isDragging }, dragRef] = useDrag({
    type: 'EDICT',
    item: { id: edict.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={dragRef as unknown as React.LegacyRef<HTMLDivElement>}
      onClick={onClick}
      className={`bg-[var(--color-bg-secondary)] border border-[var(--color-text-secondary)]/30 rounded p-3 cursor-pointer hover:border-[var(--color-accent-gold)]/50 transition-all ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <div className="flex justify-between items-center mb-2">
        <span
          className={`px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1 ${
            edict.type === '敕书'
              ? 'bg-[var(--color-accent-gold)]/20 text-[var(--color-accent-gold)]'
              : edict.type === '敕牒'
                ? 'bg-[var(--color-accent-vermillion)]/20 text-[var(--color-accent-vermillion)]'
                : 'bg-[var(--color-text-primary)]/10 text-[var(--color-text-primary)]'
          }`}
        >
          <EdictIcon className="w-3 h-3" /> {edict.type}
        </span>
        <span className="font-mono text-[var(--color-text-secondary)] text-[10px]">
          #{edict.id.split('-')[1]}
        </span>
      </div>
      <h3 className="text-sm font-serif text-[var(--color-text-primary)] mb-3 line-clamp-2">
        {edict.title}
      </h3>
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {edict.seal && (
            <FishTokenIcon className="w-4 h-4 text-[var(--color-accent-gold)]" title="已盖玺发牌" />
          )}
        </div>
        <span className="text-[var(--color-text-secondary)] text-[10px]">
          {new Date(edict.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

function WorkflowActions({ edict }: { edict: Edict }) {
  const { dispatch } = useWorkflow();

  return (
    <div className="flex items-end gap-6 border-t border-[var(--color-accent-gold)]/20 pt-6 mt-4 w-full justify-between">
      <div className="flex-1">
        <p className="text-xs text-[#8B5A2B] mb-2 font-bold font-serif">流转操作</p>
        <div className="flex gap-2">
          {edict.status === '待承旨' && (
            <button
              onClick={() =>
                dispatch({
                  type: 'UPDATE_EDICT_STATUS',
                  payload: { id: edict.id, status: '待草拟', operator: '明堂' },
                })
              }
              className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
            >
              承旨分拣
            </button>
          )}
          {edict.status === '待草拟' && (
            <button
              onClick={() =>
                dispatch({
                  type: 'UPDATE_EDICT_STATUS',
                  payload: { id: edict.id, status: '待审议', operator: '中书省' },
                })
              }
              className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
            >
              提交草拟
            </button>
          )}
          {edict.status === '待审议' && (
            <>
              <button
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_EDICT_STATUS',
                    payload: { id: edict.id, status: '待派发', operator: '门下省' },
                  })
                }
                className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
              >
                准奏
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_EDICT_STATUS',
                    payload: { id: edict.id, status: '待草拟', operator: '门下省' },
                  })
                }
                className="px-4 py-2 bg-[var(--color-bg-primary)] text-[var(--color-accent-vermillion)] text-xs rounded border border-[var(--color-accent-vermillion)]/50 hover:bg-[var(--color-accent-vermillion)]/20"
              >
                封驳
              </button>
            </>
          )}
          {edict.status === '待派发' && (
            <button
              onClick={() =>
                dispatch({
                  type: 'UPDATE_EDICT_STATUS',
                  payload: { id: edict.id, status: '执行中', operator: '尚书省' },
                })
              }
              className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
            >
              核发鱼符
            </button>
          )}
          {edict.status === '执行中' && (
            <button
              onClick={() =>
                dispatch({
                  type: 'UPDATE_EDICT_STATUS',
                  payload: { id: edict.id, status: '待回奏', operator: '六部' },
                })
              }
              className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
            >
              办结
            </button>
          )}
          {edict.status === '待回奏' && (
            <button
              onClick={() =>
                dispatch({
                  type: 'UPDATE_EDICT_STATUS',
                  payload: { id: edict.id, status: '已办结', operator: '六部' },
                })
              }
              className="px-4 py-2 bg-[var(--color-bg-secondary)] text-[var(--color-accent-gold)] text-xs rounded border border-[var(--color-accent-gold)]/50 hover:bg-[var(--color-accent-gold)]/20"
            >
              上呈回奏
            </button>
          )}
        </div>
      </div>
      <div>
        <ImperialSeal
          sealed={edict.seal}
          onSeal={() => dispatch({ type: 'SEAL_EDICT', payload: { id: edict.id } })}
          disabled={edict.status === '已办结'}
        />
      </div>
    </div>
  );
}
