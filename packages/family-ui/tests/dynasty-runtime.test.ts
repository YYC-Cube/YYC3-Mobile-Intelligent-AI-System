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
 * 测试：DynastyRuntimeContext + DynastyWorkflowContext 联动逻辑
 * ============================================================
 */

// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import React from "react";
import type { FamilyOrchestrationMode } from "@yyc3/family-agents";

class MockEventEmitter {
  private listeners: Record<string, Array<(...args: unknown[]) => void>> = {};
  on(event: string, fn: (...args: unknown[]) => void) { (this.listeners[event] ??= []).push(fn); }
  off(event: string, fn: (...args: unknown[]) => void) {
    const list = this.listeners[event];
    if (list) this.listeners[event] = list.filter(l => l !== fn);
  }
  emit(event: string, ...args: unknown[]) { this.listeners[event]?.forEach(fn => fn(...args)); }
}

function createMockOrchestrator() {
  const emitter = new MockEventEmitter();
  let mode: FamilyOrchestrationMode = "family+dynasty";
  return {
    getMode: vi.fn(() => mode),
    getStats: vi.fn(() => ({
      totalTasks: 10,
      activeEdicts: 3,
      bridgeTasks: 2,
      dynastyTasks: 5,
      familyTasks: 3,
    })),
    getReceiptsByStatus: vi.fn((status: string) => {
      if (status === "completed") return [{ id: "r1", status: "completed", mode: "family+dynasty", source: "emperor", target: "hubu", createdAt: Date.now() - 1000 }];
      if (status === "dispatched") return [{ id: "r2", status: "dispatched", mode: "dynasty-only", source: "taizi", target: "gongbu", createdAt: Date.now() - 500 }];
      if (status === "queued") return [{ id: "r3", status: "queued", mode: "dynasty-only", source: "emperor", target: "libu", createdAt: Date.now() }];
      return [];
    }),
    switchMode: vi.fn(async (m: FamilyOrchestrationMode) => { mode = m; emitter.emit("mode:changed"); }),
    submitEdict: vi.fn(async (edict: unknown) => ({
      id: `r-${Date.now()}`,
      status: "queued" as const,
      mode: "family+dynasty" as const,
      source: (edict as { from: string }).from,
      target: (edict as { to: string }).to,
      createdAt: Date.now(),
    })),
    isBridgeActive: vi.fn(() => true),
    on: emitter.on.bind(emitter),
    off: emitter.off.bind(emitter),
    emit: emitter.emit.bind(emitter),
  };
}

function createMockBridge() {
  const emitter = new MockEventEmitter();
  return {
    ...emitter,
    getStats: vi.fn(() => ({
      totalDispatches: 5,
      successfulDispatches: 4,
      failedDispatches: 1,
      activeMappings: 3,
    })),
    getAllMappings: vi.fn(() => [
      { familyMember: "qianhang", dynastyAgent: "hubu", skillCategories: ["data", "analysis"] },
      { familyMember: "prophet", dynastyAgent: "taizi", skillCategories: ["planning"] },
    ]),
    setMode: vi.fn((_m: string) => { emitter.emit("bridge:mode-changed"); }),
    dispatchToFamily: vi.fn(),
    on: emitter.on.bind(emitter),
    off: emitter.off.bind(emitter),
  };
}

// --- DynastyRuntimeContext tests ---
describe("DynastyRuntimeContext", () => {
  let mockOrchestrator: ReturnType<typeof createMockOrchestrator>;
  let mockBridge: ReturnType<typeof createMockBridge>;

  beforeEach(() => {
    mockOrchestrator = createMockOrchestrator() as unknown as ReturnType<typeof createMockOrchestrator>;
    mockBridge = createMockBridge() as unknown as ReturnType<typeof createMockBridge>;
  });

  it("throws error when useDynastyRuntime is used outside provider", async () => {
    expect.assertions(1);
    try {
      const mod = await import("../src/dynasty/store/DynastyRuntimeContext.js");
      renderHook(() => mod.useDynastyRuntime());
    } catch (e: unknown) {
      expect((e as Error).message).toContain("useDynastyRuntime must be used within a DynastyRuntimeProvider");
    }
  });

  it("provides initial runtime values", async () => {
    const mod = await import("../src/dynasty/store/DynastyRuntimeContext.js");
    const { result } = renderHook(() => mod.useDynastyRuntime(), {
      wrapper: ({ children }: { children: React.ReactNode }) => (
        React.createElement(mod.DynastyRuntimeProvider, { orchestrator: mockOrchestrator as never, bridge: mockBridge as never }, children)
      ),
    });

    await act(async () => {
      await new Promise(r => setTimeout(r, 50));
    });

    expect(result.current.mode).toBe("family+dynasty");
    expect(result.current.stats.totalTasks).toBe(10);
    expect(result.current.receipts.length).toBe(3);
    expect(result.current.mappings.length).toBe(2);
    expect(result.current.isReady).toBe(true);
  });

  it("switchMode calls orchestrator and bridge", async () => {
    const mod = await import("../src/dynasty/store/DynastyRuntimeContext.js");
    const { result } = renderHook(() => mod.useDynastyRuntime(), {
      wrapper: ({ children }: { children: React.ReactNode }) => (
        React.createElement(mod.DynastyRuntimeProvider, { orchestrator: mockOrchestrator as never, bridge: mockBridge as never }, children)
      ),
    });

    await act(async () => {
      await result.current.switchMode("dynasty-only");
    });

    expect(mockOrchestrator.switchMode).toHaveBeenCalledWith("dynasty-only");
    expect(mockBridge.setMode).toHaveBeenCalledWith("dynasty-only");
    expect(result.current.mode).toBe("dynasty-only");
  });

  it("submitEdict creates receipt and dispatches to family", async () => {
    const mod = await import("../src/dynasty/store/DynastyRuntimeContext.js");
    const { result } = renderHook(() => mod.useDynastyRuntime(), {
      wrapper: ({ children }: { children: React.ReactNode }) => (
        React.createElement(mod.DynastyRuntimeProvider, { orchestrator: mockOrchestrator as never, bridge: mockBridge as never }, children)
      ),
    });

    const testEdict = {
      version: "1.0",
      message_id: "test-edict-001",
      timestamp: new Date().toISOString(),
      from: "emperor" as const,
      to: "taizi" as const,
      type: "edict" as const,
      payload: { content: { text: "测试旨意" }, urgency: "medium" as const },
    };

    await act(async () => {
      const receipt = await result.current.submitEdict(testEdict as never);
      expect(receipt.id).toBeTruthy();
    });

    expect(mockOrchestrator.submitEdict).toHaveBeenCalledWith(testEdict);
  });

  it("refreshes data on orchestrator events", async () => {
    const mod = await import("../src/dynasty/store/DynastyRuntimeContext.js");
    const { result } = renderHook(() => mod.useDynastyRuntime(), {
      wrapper: ({ children }: { children: React.ReactNode }) => (
        React.createElement(mod.DynastyRuntimeProvider, { orchestrator: mockOrchestrator as never, bridge: mockBridge as never }, children)
      ),
    });

    await act(async () => {
      mockOrchestrator.emit("task:completed", { id: "new-task" });
      await new Promise(r => setTimeout(r, 50));
    });

    expect(mockOrchestrator.getStats).toHaveBeenCalled();
    expect(mockBridge.getStats).toHaveBeenCalled();
  });
});

// --- DynastyWorkflowContext tests ---
describe("DynastyWorkflowContext", () => {
  it("workflowReducer handles CREATE_EDICT", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const newState = mod.workflowReducer(mod.initialState, {
      type: "CREATE_EDICT",
      payload: { title: "测试敕书", content: "测试内容", type: "敕书" },
    });

    expect(newState.edicts).toHaveLength(3);
    expect(newState.edicts[0].title).toBe("测试敕书");
    expect(newState.edicts[0].status).toBe("待承旨");
    expect(newState.edicts[0].seal).toBe(false);
    expect(newState.history[0].action).toBe("拟旨");
  });

  it("workflowReducer handles UPDATE_EDICT_STATUS", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const newState = mod.workflowReducer(mod.initialState, {
      type: "UPDATE_EDICT_STATUS",
      payload: { id: "EDICT-001", status: "已办结", operator: "皇帝" },
    });

    expect(newState.edicts[0].status).toBe("已办结");
    expect(newState.history[0].action).toBe("流转");
    expect(newState.history[0].details).toContain("已办结");
  });

  it("workflowReducer handles SEAL_EDICT", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const newState = mod.workflowReducer(mod.initialState, {
      type: "SEAL_EDICT",
      payload: { id: "EDICT-001" },
    });

    expect(newState.edicts[0].seal).toBe(true);
    expect(newState.history[0].action).toBe("盖玺");
  });

  it("workflowReducer handles SYNC_RECEIPTS", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const newState = mod.workflowReducer(mod.initialState, {
      type: "SYNC_RECEIPTS",
      payload: {
        receipts: [
          { id: "r1", status: "completed", mode: "family+dynasty", source: "emperor", target: "hubu", createdAt: Date.now() },
        ],
      },
    });

    expect(newState.edicts.length).toBeGreaterThanOrEqual(2);
  });

  it("workflowReducer handles SET_CONNECTION", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const newState = mod.workflowReducer(mod.initialState, {
      type: "SET_CONNECTION",
      payload: true,
    });

    expect(newState.isConnected).toBe(true);
  });

  it("receiptToEdictStatus maps correctly", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    expect(mod.receiptToEdictStatus("queued")).toBe("待承旨");
    expect(mod.receiptToEdictStatus("dispatched")).toBe("执行中");
    expect(mod.receiptToEdictStatus("completed")).toBe("已办结");
    expect(mod.receiptToEdictStatus("failed")).toBe("待审议");
  });

  it("buildRuntimeEdict creates valid EdictMessage", async () => {
    const mod = await import("../src/dynasty/store/DynastyWorkflowContext.js");

    const msg = mod.buildRuntimeEdict("测试", "内容", "edict");
    expect(msg.message_id).toContain("edict-");
    expect(msg.from).toBe("emperor");
    expect(msg.to).toBe("taizi");
    expect(msg.type).toBe("edict");
    expect(msg.payload.content.text).toBe("测试｜内容");
  });
});
