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
import { useLocation } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DynastyOrchestrator, DynastyFamilyBridge } from '@yyc3/dynasty-bridge';
import { DynastyRuntimeProvider } from './store/DynastyRuntimeContext.js';
import { WorkflowProvider } from './store/DynastyWorkflowContext.js';
import { DynastyNavigation } from './components/DynastyNavigation.js';
import { CourtHall } from './pages/CourtHall.js';
import { EdictBoard } from './pages/EdictBoard.js';
import { ArchiveBoard } from './pages/ArchiveBoard.js';
import { TaishiMonitor } from './pages/TaishiMonitor.js';
import { TimelinePage } from './pages/TimelinePage.js';
import { WelcomePage } from './pages/WelcomePage.js';
import { HonorSanctuary } from './pages/HonorSanctuary.js';
import { LibraryHall } from './pages/LibraryHall.js';
import { GongbuWorkshop } from './pages/GongbuWorkshop.js';
import { TwinStarBridge } from './pages/TwinStarBridge.js';

import './styles/theme.css';

export interface DynastyRouterProps {
  /** 可选的初始子页面，默认从 URL 解析 */
  defaultPage?: string;
}

function useDynastySubpath(): string {
  const location = useLocation();
  const prefix = '/ai-family/dynasty';
  const raw = location.pathname.startsWith(prefix)
    ? location.pathname.slice(prefix.length)
    : location.pathname;
  return raw.replace(/^\/+/, '') || 'court';
}

function createDynastyRuntime() {
  const orchestrator = new DynastyOrchestrator({
    mode: 'family+dynasty',
    busConfig: {
      maxQueueSize: 1000,
      retryPolicy: { maxRetries: 3, backoffFactor: 1.5 },
    },
    familyBusConfig: {
      maxQueueSize: 500,
      retryPolicy: { maxRetries: 3, backoffFactor: 1.5 },
    },
  });

  const bridge = new DynastyFamilyBridge('family+dynasty');

  return { orchestrator, bridge };
}

export function DynastyRouter(): React.ReactElement {
  const subpath = useDynastySubpath();
  const { orchestrator, bridge } = React.useMemo(() => createDynastyRuntime(), []);

  return (
    <DynastyRuntimeProvider orchestrator={orchestrator} bridge={bridge}>
      <WorkflowProvider>
        <DndProvider backend={HTML5Backend}>
          <div className="dynasty-theme min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
            <DynastyNavigation current={subpath} />
            <main className="pt-14 min-h-screen">
              {subpath === 'court' && <CourtHall />}
              {subpath === 'edict' && <EdictBoard />}
              {subpath === 'archive' && <ArchiveBoard />}
              {subpath === 'monitor' && <TaishiMonitor />}
              {subpath === 'timeline' && <TimelinePage />}
              {subpath === 'honors' && <HonorSanctuary />}
              {subpath === 'skills' && <LibraryHall />}
              {subpath === 'workflow' && <GongbuWorkshop />}
              {subpath === 'bridge' && <TwinStarBridge />}
              {(subpath === '' || subpath === 'welcome') && <WelcomePage />}
            </main>
          </div>
        </DndProvider>
      </WorkflowProvider>
    </DynastyRuntimeProvider>
  );
}
