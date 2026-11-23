# @yyc3/dynasty-bridge

> YYC³ 双架构可选桥接 — AI Family ↔ Dynasty-Framework

## 概述

`dynasty-bridge` 实现了 AI Family 与 Dynasty-Framework 双架构的可选桥接层。支持两种架构独立运行或协同工作，提供统一任务管理、双向映射和混合编排。

## 模块结构

```
src/
├── DynastyFamilyBridge.ts      # 双架构映射桥接
├── DynastyOrchestrator.ts      # 混合编排器
├── UnifiedTaskManager.ts       # 统一任务管理器
└── index.ts                    # 导出
```

## 核心设计

### 双架构映射

```
AI Family (8 Agents)  ←→  Dynasty-Framework (12 Agents)
     言启·千行              ←→  礼部 (标准规范)
     预见·先知              ←→  户部 (数据统计)
     智云·守护              ←→  刑部 (合规审计)
     ...
```

### 统一任务管理

`UnifiedTaskManager` 支持：
- 跨架构任务分发
- 任务优先级管理
- 结果合并与冲突解决

### 混合编排

`DynastyOrchestrator` 协调 Family Agent 与 Dynasty Agent 的混合工作流。

## 快速使用

```typescript
import { DynastyFamilyBridge, UnifiedTaskManager } from '@yyc3/dynasty-bridge';

const bridge = new DynastyFamilyBridge();
await bridge.initialize();

// 统一任务管理
const taskManager = new UnifiedTaskManager(bridge);
await taskManager.dispatch(task);
```

## 脚本

```bash
pnpm build        # TypeScript 编译
pnpm typecheck    # 类型检查
pnpm test         # 运行测试 (Vitest)
pnpm clean        # 清理 dist/
```

## 测试

2 个测试文件 · 73 个测试用例

覆盖：桥接集成、边界情况处理。

## 依赖

- `@yyc3/family-core` — 核心引擎
- `@yyc3/family-agents` — Family Agent
- `@yyc3/dynasty-core` — Dynasty 框架

## License

Apache-2.0 © YanYuCloudCube Team
