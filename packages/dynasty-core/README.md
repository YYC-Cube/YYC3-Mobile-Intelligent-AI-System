# @yyc3/dynasty-core

> YYC³ Dynasty-Framework 三省六部治理框架

## 概述

`dynasty-core` 实现了中国古典三省六部治理架构的 AI Agent 系统。12 位朝堂 Agent 分权制衡，通过圣旨协议 (Edict Protocol) 进行通信，形成完整的决策-审核-执行闭环。

## 朝堂 Agent

| Agent | 职能 | 职权 |
|-------|------|------|
| 👑 皇帝 (Emperor) | 最高决策 | 颁发圣旨 |
| 🤴 太子 (Taizi) | 储君代理 | 代行皇权 |
| 中书省 (Zhongshu) | 草拟政令 | 起草、修改 |
| 门下省 (Menxia) | 审核封驳 | 封驳、驳回 |
| 尚书省 (Shangshu) | 执行分发 | 分发六部 |
| 户部 (Hubu) | 财税统计 | 数据统计 |
| 礼部 (Libu) | 礼仪标准 | 标准规范 |
| 兵部 (Bingbu) | 资源调度 | 资源分配 |
| 刑部 (Xingbu) | 审计合规 | 合规检查 |
| 工部 (Gongbu) | 工程构建 | 构建部署 |
| 吏部 (Libu HR) | 人事管理 | Agent 管理 |
| 早朝官 (Zaochao) | 朝会协调 | 会话协调 |

## 模块结构

```
src/
├── agents/
│   ├── DynastyBaseAgent.ts      # 朝堂 Agent 基类
│   ├── EmperorAgent.ts          # 皇帝
│   ├── TaiziAgent.ts            # 太子
│   ├── ZhongshuAgent.ts         # 中书省
│   ├── MenxiaAgent.ts           # 门下省
│   ├── ShangshuAgent.ts         # 尚书省
│   ├── HubuAgent.ts             # 户部
│   ├── LibuAgent.ts             # 礼部
│   ├── BingbuAgent.ts           # 兵部
│   ├── XingbuAgent.ts           # 刑部
│   ├── GongbuAgent.ts           # 工部
│   ├── LibuHRAgent.ts           # 吏部
│   └── ZaochaoAgent.ts          # 早朝官
├── bus/
│   └── DynastyMessageBus.ts     # 朝堂消息总线
├── honors/
│   ├── HonorsRegistry.ts        # 勋章注册
│   └── HonorsSystem.ts          # 勋章体系
└── protocol/
    ├── DynastyTypes.ts          # 类型定义
    └── EdictMessage.ts          # 圣旨协议
```

## 核心设计

### 圣旨协议 (Edict Protocol)

```
皇帝颁发 → 中书省草拟 → 门下省审核 → 尚书省分发 → 六部执行
    ↓           ↓           ↓           ↓
  决策        起草        封驳/通过    分派
```

### 勋章体系

基于贡献度的激励机制，通过 `HonorsSystem` 管理勋章的颁发和记录。

## 快速使用

```typescript
import { DynastyMessageBus, EmperorAgent } from '@yyc3/dynasty-core';

const bus = new DynastyMessageBus();
const emperor = new EmperorAgent();
await emperor.initialize();
```

## 脚本

```bash
pnpm build        # TypeScript 编译
pnpm typecheck    # 类型检查
pnpm test         # 运行测试 (Vitest)
pnpm clean        # 清理 dist/
```

## 测试

3 个测试文件 · 63 个测试用例

覆盖：朝堂集成、消息总线、圣旨协议。

## 依赖

- `@yyc3/family-core` — 核心引擎

## License

Apache-2.0 © YanYuCloudCube Team
