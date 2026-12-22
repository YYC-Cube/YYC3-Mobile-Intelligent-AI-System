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

import React, {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';
import type { EdictMessage, EdictType } from '@yyc3/dynasty-core';
import type { TaskReceipt } from '@yyc3/dynasty-bridge';
import { useDynastyRuntime, type DynastyRuntimeValue } from './DynastyRuntimeContext.js';

export type EdictStatus =
  | '待承旨'
  | '待草拟'
  | '待审议'
  | '待派发'
  | '执行中'
  | '待回奏'
  | '已办结';

export function buildRuntimeEdict(title: string, content: string, type: EdictType): EdictMessage {
  return {
    version: '1.0',
    message_id: `edict-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date().toISOString(),
    from: 'emperor',
    to: 'taizi',
    type,
    payload: {
      content: { text: `${title}｜${content}` },
      urgency: 'medium',
    },
  };
}

export interface HistoryLog {
  id: string;
  edictId: string;
  timestamp: string;
  action: string;
  operator: string;
  details: string;
}

export interface Edict {
  id: string;
  title: string;
  content: string;
  status: EdictStatus;
  type: '制书' | '敕书' | '敕牒';
  createdAt: string;
  seal: boolean;
  receipt?: TaskReceipt;
}

interface WorkflowState {
  edicts: Edict[];
  history: HistoryLog[];
  isConnected: boolean;
}

type WorkflowAction =
  | { type: 'CREATE_EDICT'; payload: Omit<Edict, 'id' | 'createdAt' | 'seal' | 'status'> }
  | { type: 'UPDATE_EDICT_STATUS'; payload: { id: string; status: EdictStatus; operator: string } }
  | { type: 'SEAL_EDICT'; payload: { id: string } }
  | { type: 'SET_CONNECTION'; payload: boolean }
  | { type: 'SYNC_FROM_SERVER'; payload: { edicts: Edict[]; history: HistoryLog[] } }
  | { type: 'SYNC_RECEIPTS'; payload: { receipts: TaskReceipt[] } };

export function receiptToEdictStatus(status: TaskReceipt['status']): EdictStatus {
  switch (status) {
    case 'queued':
      return '待承旨';
    case 'dispatched':
      return '执行中';
    case 'completed':
      return '已办结';
    case 'failed':
      return '待审议';
    default:
      return '待承旨';
  }
}

function deriveEdictsFromReceipts(receipts: TaskReceipt[]): Edict[] {
  return receipts.map((receipt): Edict => {
    const result = receipt.result as { routed?: string; note?: string; error?: string } | undefined;
    const title = result?.note ?? `任务 ${receipt.id.slice(-6)}`;
    const content = result?.error
      ? `运行时异常：${result.error}`
      : `来源：${receipt.source} → 目标：${receipt.target} | 模式：${receipt.mode}`;

    return {
      id: receipt.id,
      title,
      content,
      status: receiptToEdictStatus(receipt.status),
      type:
        receipt.mode === 'family+dynasty'
          ? '制书'
          : receipt.mode === 'dynasty-only'
            ? '敕书'
            : '敕牒',
      createdAt: new Date(receipt.createdAt).toISOString(),
      seal: receipt.status !== 'queued',
      receipt,
    };
  });
}

export const initialState: WorkflowState = {
  edicts: [
    {
      id: 'EDICT-001',
      title: '重建洛阳南市水系',
      content: '着工部协同户部，于本月内调拨银两，疏浚南市水系，不得有误。',
      status: '待派发',
      type: '敕书',
      createdAt: new Date().toISOString(),
      seal: true,
    },
    {
      id: 'EDICT-002',
      title: '加急：突发系统漏洞修复',
      content: '刑部急奏，藏经阁数据存有漏洞，速令兵部进行热修复。',
      status: '执行中',
      type: '敕牒',
      createdAt: new Date().toISOString(),
      seal: true,
    },
  ],
  history: [
    {
      id: 'LOG-001',
      edictId: 'EDICT-001',
      timestamp: new Date().toISOString(),
      action: '拟旨',
      operator: '天堂·天子',
      details: '创建了敕书：重建洛阳南市水系',
    },
  ],
  isConnected: false,
};

const WorkflowContext = createContext<
  | {
      state: WorkflowState;
      dispatch: React.Dispatch<WorkflowAction>;
    }
  | undefined
>(undefined);

export function workflowReducer(state: WorkflowState, action: WorkflowAction): WorkflowState {
  switch (action.type) {
    case 'CREATE_EDICT': {
      const newEdict: Edict = {
        ...action.payload,
        id: `EDICT-${Date.now().toString().slice(-4)}`,
        status: '待承旨',
        createdAt: new Date().toISOString(),
        seal: false,
      };
      return {
        ...state,
        edicts: [newEdict, ...state.edicts],
        history: [
          {
            id: `LOG-${Date.now()}`,
            edictId: newEdict.id,
            timestamp: new Date().toISOString(),
            action: '拟旨',
            operator: '天堂·天子',
            details: `创建了${newEdict.type}：${newEdict.title}`,
          },
          ...state.history,
        ],
      };
    }
    case 'UPDATE_EDICT_STATUS': {
      return {
        ...state,
        edicts: state.edicts.map((e) =>
          e.id === action.payload.id ? { ...e, status: action.payload.status } : e,
        ),
        history: [
          {
            id: `LOG-${Date.now()}`,
            edictId: action.payload.id,
            timestamp: new Date().toISOString(),
            action: '流转',
            operator: action.payload.operator,
            details: `状态变更为：${action.payload.status}`,
          },
          ...state.history,
        ],
      };
    }
    case 'SEAL_EDICT': {
      return {
        ...state,
        edicts: state.edicts.map((e) => (e.id === action.payload.id ? { ...e, seal: true } : e)),
        history: [
          {
            id: `LOG-${Date.now()}`,
            edictId: action.payload.id,
            timestamp: new Date().toISOString(),
            action: '盖玺',
            operator: '最高权限',
            details: '加盖传国玉玺，敕令生效',
          },
          ...state.history,
        ],
      };
    }
    case 'SET_CONNECTION': {
      return { ...state, isConnected: action.payload };
    }
    case 'SYNC_FROM_SERVER': {
      return {
        ...state,
        edicts: action.payload.edicts,
        history: action.payload.history,
      };
    }
    case 'SYNC_RECEIPTS': {
      const derived = deriveEdictsFromReceipts(action.payload.receipts);
      const existingIds = new Set(state.edicts.map((e) => e.id));
      const merged = [...state.edicts, ...derived.filter((d) => !existingIds.has(d.id))].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      return { ...state, edicts: merged };
    }
    default:
      return state;
  }
}

export function WorkflowProvider({ children }: { children: ReactNode }): React.ReactElement {
  const [state, dispatch] = useReducer(workflowReducer, initialState);
  let runtime: DynastyRuntimeValue | undefined;
  try {
    runtime = useDynastyRuntime();
  } catch {
    runtime = undefined;
  }

  const runtimeRef = useRef(runtime);
  runtimeRef.current = runtime;

  useEffect(() => {
    if (runtime) {
      dispatch({ type: 'SET_CONNECTION', payload: runtime.isReady });
      dispatch({ type: 'SYNC_RECEIPTS', payload: { receipts: runtime.receipts } });
    }
  }, [runtime?.isReady, runtime?.receipts.length]);

  const dispatchWithRuntime = useRef<React.Dispatch<WorkflowAction>>((action: WorkflowAction) => {
    dispatch(action);

    if (action.type === 'CREATE_EDICT' && runtimeRef.current) {
      const { title, content, type } = action.payload;
      const edictType: EdictType =
        type === '制书' ? 'edict' : type === '敕书' ? 'dispatch' : 'memorial';
      const message = buildRuntimeEdict(title, content, edictType);
      void runtimeRef.current.submitEdict(message);
    }
  }).current;

  useEffect(() => {
    const connectTimer = setTimeout(() => {
      dispatch({ type: 'SET_CONNECTION', payload: true });
    }, 800);

    return () => {
      clearTimeout(connectTimer);
      dispatch({ type: 'SET_CONNECTION', payload: false });
    };
  }, []);

  return (
    <WorkflowContext.Provider value={{ state, dispatch: dispatchWithRuntime }}>
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (context === undefined) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
}
