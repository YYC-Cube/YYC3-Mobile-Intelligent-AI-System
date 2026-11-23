# YYC³ MovPlug-AI

> 🌹 **移动插拔式 Agent-Skills 生态系统** — 人从众曌众从人 · 亦师亦友亦伯乐

[![CI](https://github.com/YanYuCloudCube/MovPlug-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/YanYuCloudCube/MovPlug-AI/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)

## 🌟 项目简介

YYC³ MovPlug-AI 是一个**双独立、可选组合**的 AI Agent-Skills 生态系统，融合了中国古典治理智慧与现代 AI 架构：

- **AI Family** — 8 位人格化智能体，各自拥有独特的情感基调和专业技能
- **Dynasty-Framework** — 三省六部治理框架，12 位朝堂 Agent 分权制衡
- **Dual Architecture Bridge** — 双架构可选桥接，Family 与 Dynasty 独立运行或协同工作
- **35 Skills** — 7 大类别技能生态，MCP 兼容设计
- **9 UI Bindings** — 响应式绑定层 + 6 React 组件

## 📦 Packages

| Package | 描述 | 版本 |
|---------|------|------|
| `@yyc3/family-core` | 核心引擎 — 编排、模型路由、消息总线、安全 | ![npm](https://img.shields.io/badge/v0.1.0-dev-orange) |
| `@yyc3/family-agents` | 8 位家人 Agent — 人格化智能体 (PDAMR 认知循环) | ![npm](https://img.shields.io/badge/v0.1.0-dev-orange) |
| `@yyc3/dynasty-core` | 三省六部治理框架 — 12 Agent + 圣旨协议 | ![npm](https://img.shields.io/badge/v0.1.0-dev-orange) |
| `@yyc3/family-skills` | 35 Skills 生态 — NLU/分析/预测/推荐/编排/安全/质量/创意 | ![npm](https://img.shields.io/badge/v0.1.0-dev-orange) |
| `@yyc3/dynasty-bridge` | 双架构可选桥接 — Family ↔ Dynasty | ![npm](https://img.shields.io/badge/v0.1.0-dev-orange) |
| `@yyc3/family-ui` | UI 表现层 — 9 Bindings + 6 React 组件 + 10 语言 i18n | Private |

## 🚀 快速开始

### 环境要求

- Node.js ≥ 20.0.0
- pnpm ≥ 11.0.0

### 安装

```bash
git clone https://github.com/YanYuCloudCube/MovPlug-AI.git
cd MovPlug-AI
pnpm install
```

### 构建

```bash
# 构建 all packages (按依赖顺序)
pnpm build

# 构建单个 package
cd packages/family-core && npx tsc
```

### 测试

```bash
# 测试 all packages
pnpm test

# 测试单个 package
cd packages/family-agents && npx vitest run
```

## 🏗️ 架构

```
┌─────────────────────────────────────────────────────────┐
│                    family-ui (表现层)                     │
│  9 Bindings · 6 React Components · I18n(10语言) · Auth  │
├───────────────────┬─────────────────────────────────────┤
│  family-agents    │  dynasty-bridge                     │
│  8 Family Agents  │  Bridge + Orchestrator + TaskManager│
├───────────────────┼─────────────────────────────────────┤
│  family-skills    │  dynasty-core                       │
│  35 Skills · 7类  │  12 Dynasty Agents · Bus · Edict   │
├───────────────────┴─────────────────────────────────────┤
│                 family-core (基础引擎层)                  │
│  BaseAgent · AgentManager · Orchestrator · MessageBus    │
│  ToolRegistry · ModelRouter · Security (4模块)           │
└─────────────────────────────────────────────────────────┘
```

### 依赖链

```
family-core → family-agents → family-skills
family-core → dynasty-core  → dynasty-bridge → family-ui
```

## 👥 AI Family 八位家人

| 成员 | 角色 | 色调 | 技能领域 |
|------|------|------|----------|
| 🧭 言启·千行 | 导航员 | warm | NLU |
| 🤔 语枢·万物 | 思考者 | scholarly | Analysis |
| 🔮 预见·先知 | 预言家 | calm | Prediction |
| 🎯 千里·伯乐 | 推荐官 | inspiring | Recommendation |
| 🧠 元启·天枢 | 总指挥 | sharp | Orchestration |
| 🛡️ 智云·守护 | 安全官 | stern | Security |
| 📚 格物·宗师 | 质量官 | scholarly | Quality |
| 🎨 创想·灵韵 | 创意官 | creative | Creative |

## ⚔️ Dynasty-Framework 三省六部

| Agent | 职能 |
|-------|------|
| 👑 皇帝 (Emperor) | 最高决策 |
| 🤴 太子 (Taizi) | 储君代理 |
| 中书省 (Zhongshu) | 草拟政令 |
| 门下省 (Menxia) | 审核封驳 |
| 尚书省 (Shangshu) | 执行分发 |
| 户部 (Hubu) | 财税统计 |
| 礼部 (Libu) | 礼仪标准 |
| 兵部 (Bingbu) | 资源调度 |
| 刑部 (Xingbu) | 审计合规 |
| 工部 (Gongbu) | 工程构建 |
| 吏部 (Libu HR) | 人事管理 |
| 早朝官 (Zaochao) | 朝会协调 |

## 🛡️ 安全模块

YYC³ 内置 4 个安全模块 (OWASP Agentic Top 10 对齐):

- **OutputValidator** — Agent 输出验证网关 (AG03)
- **RateLimiter** — 请求频率限制 (AG10)
- **AuditLogger** — 全链路审计日志 (AG08)
- **SkillSandbox** — Skill 执行沙箱 (AG05)


## 📊 项目数据

| 指标 | 数值 |
|------|------|
| Packages | 6 |
| 源文件 | 80+ TypeScript |
| 代码行数 | 15,000+ |
| 测试 | **657** (29 文件) |
| Agent | 20 (8 Family + 12 Dynasty) |
| Skills | 35 |
| UI Bindings | 9 |
| React Components | 6 |
| 安全模块 | 4 (OWASP Agentic Top 10) |

## 📚 文档

| 文档 | 说明 |
|------|------|
| [AGENTS.md](./AGENTS.md) | AI Agent 开发指引 (Monorepo 结构/命令/规范) |
| [CHANGELOG.md](./CHANGELOG.md) | 版本变更记录 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 贡献指南 |
| [docs/](./docs/) | 项目文档库 |
| [docs/planning/](./docs/planning/) | 规划与执行计划 |

各 Package 独立文档请参阅 `packages/<name>/README.md`。

## 📄 License

[Apache-2.0](./LICENSE)

---

🌹 **YYC³ AI Family** — 人从众曌众从人 · 亦师亦友亦伯乐

永久开源 · 感恩前行 · [matrix.yyc3.top](https://matrix.yyc3.top)
