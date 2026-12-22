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
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { FamilyOrchestrationMode } from '@yyc3/family-agents';
import type { DynastyOrchestrator, OrchestratorStats, TaskReceipt } from '@yyc3/dynasty-bridge';
import type { DynastyFamilyBridge, BridgeStats, BridgeMapping } from '@yyc3/dynasty-bridge';
import type { EdictMessage } from '@yyc3/dynasty-core';

export interface DynastyRuntimeValue {
  orchestrator: DynastyOrchestrator;
  bridge: DynastyFamilyBridge;
  mode: FamilyOrchestrationMode;
  stats: OrchestratorStats;
  bridgeStats: BridgeStats;
  mappings: BridgeMapping[];
  receipts: TaskReceipt[];
  isReady: boolean;
  switchMode: (mode: FamilyOrchestrationMode) => Promise<void>;
  submitEdict: (edict: EdictMessage) => Promise<TaskReceipt>;
  refresh: () => void;
}

const DynastyRuntimeContext = createContext<DynastyRuntimeValue | undefined>(undefined);

export interface DynastyRuntimeProviderProps {
  children: ReactNode;
  orchestrator: DynastyOrchestrator;
  bridge: DynastyFamilyBridge;
}

export function DynastyRuntimeProvider({
  children,
  orchestrator,
  bridge,
}: DynastyRuntimeProviderProps): React.ReactElement {
  const [mode, setMode] = useState<FamilyOrchestrationMode>(orchestrator.getMode());
  const [stats, setStats] = useState<OrchestratorStats>(orchestrator.getStats());
  const [bridgeStats, setBridgeStats] = useState<BridgeStats>(bridge.getStats());
  const [mappings, setMappings] = useState<BridgeMapping[]>(bridge.getAllMappings());
  const [receipts, setReceipts] = useState<TaskReceipt[]>([]);
  const [isReady, setIsReady] = useState(false);

  const mountedRef = useRef(false);

  const refresh = useCallback((): void => {
    setMode(orchestrator.getMode());
    setStats(orchestrator.getStats());
    setBridgeStats(bridge.getStats());
    setMappings(bridge.getAllMappings());
    setReceipts([
      ...orchestrator.getReceiptsByStatus('completed'),
      ...orchestrator.getReceiptsByStatus('dispatched'),
      ...orchestrator.getReceiptsByStatus('queued'),
      ...orchestrator.getReceiptsByStatus('failed'),
    ]);
  }, [orchestrator, bridge]);

  const switchMode = useCallback(
    async (nextMode: FamilyOrchestrationMode): Promise<void> => {
      await orchestrator.switchMode(nextMode);
      bridge.setMode(nextMode);
      refresh();
    },
    [orchestrator, bridge, refresh],
  );

  const submitEdict = useCallback(
    async (edict: EdictMessage): Promise<TaskReceipt> => {
      const receipt = await orchestrator.submitEdict(edict);

      if (orchestrator.isBridgeActive()) {
        const payload = edict.payload as
          | { content?: { text?: string }; edict_id?: string }
          | undefined;
        const text =
          payload && typeof payload.content === 'object' && payload.content !== null
            ? (payload.content as { text?: string }).text
            : undefined;
        bridge.dispatchToFamily(
          receipt.id,
          edict.from,
          {
            id: receipt.id,
            assignee: 'hubu',
            description: text ?? `Bridge dispatch for ${edict.type}`,
            priority: 'medium',
          },
          edict.payload,
        );
      }

      refresh();
      return receipt;
    },
    [orchestrator, bridge, refresh],
  );

  useEffect(() => {
    mountedRef.current = true;
    refresh();
    setIsReady(true);

    const onChange = (): void => {
      if (mountedRef.current) refresh();
    };

    orchestrator.on('mode:changed', onChange);
    orchestrator.on('task:completed', onChange);
    orchestrator.on('task:failed', onChange);
    orchestrator.on('task:dynasty-dispatch', onChange);
    orchestrator.on('task:family-dispatch', onChange);
    orchestrator.on('task:bridge-dispatch', onChange);

    bridge.on('bridge:mode-changed', onChange);
    bridge.on('dispatch:to-family', onChange);
    bridge.on('report:to-dynasty', onChange);
    bridge.on('mapping:added', onChange);
    bridge.on('mapping:removed', onChange);

    return () => {
      mountedRef.current = false;
      orchestrator.off('mode:changed', onChange);
      orchestrator.off('task:completed', onChange);
      orchestrator.off('task:failed', onChange);
      orchestrator.off('task:dynasty-dispatch', onChange);
      orchestrator.off('task:family-dispatch', onChange);
      orchestrator.off('task:bridge-dispatch', onChange);

      bridge.off('bridge:mode-changed', onChange);
      bridge.off('dispatch:to-family', onChange);
      bridge.off('report:to-dynasty', onChange);
      bridge.off('mapping:added', onChange);
      bridge.off('mapping:removed', onChange);
    };
  }, [orchestrator, bridge, refresh]);

  return (
    <DynastyRuntimeContext.Provider
      value={{
        orchestrator,
        bridge,
        mode,
        stats,
        bridgeStats,
        mappings,
        receipts,
        isReady,
        switchMode,
        submitEdict,
        refresh,
      }}
    >
      {children}
    </DynastyRuntimeContext.Provider>
  );
}

export function useDynastyRuntime(): DynastyRuntimeValue {
  const context = useContext(DynastyRuntimeContext);
  if (context === undefined) {
    throw new Error('useDynastyRuntime must be used within a DynastyRuntimeProvider');
  }
  return context;
}
