# YYC³ MovPlug-AI — 移动插拔式 Agent-Skills 生态系统

<p align="center">
  <img src="public/yyc3-family.png" alt="YYC³ Family" width="100%" />
</p>
<!-- yyc3:standard-badges -->
<p align="center">
  <a href="https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/actions/workflows/deploy-pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/deploy-pages.yml?branch=main&style=flat-square&label=Pages" alt="Pages"></a>
  <a href="https://mobile-ai.yyc3.top"><img src="https://img.shields.io/badge/site-mobile-ai.yyc3.top-00d4ff?style=flat-square&logo=githubpages&logoColor=white" alt="Live Site"></a>
  <a href="https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System"><img src="https://img.shields.io/github/last-commit/YYC-Cube/YYC3-Mobile-Intelligent-AI-System?style=flat-square" alt="Last Commit"></a>
  <a href="https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System"><img src="https://img.shields.io/github/languages/top/YYC-Cube/YYC3-Mobile-Intelligent-AI-System?style=flat-square" alt="Top Language"></a>
  <a href="https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System"><img src="https://img.shields.io/github/repo-size/YYC-Cube/YYC3-Mobile-Intelligent-AI-System?style=flat-square" alt="Repo Size"></a>
</p>


> 🌹 **人从众曌众从人 · 亦师亦友亦伯乐**
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_

## 徽章体系

### 状态徽章

[![CI](https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/actions/workflows/ci.yml)
[![Release](https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/actions/workflows/release.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System/actions/workflows/release.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.1.0-orange.svg)](./CHANGELOG.md)

### 技术栈徽章

![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520-339933?logo=node.js&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)

### 质量徽章

![Tests](https://img.shields.io/badge/tests-1121%20%E2%9C%94-brightgreen)
![Coverage](https://img.shields.io/badge/typecheck-strict%20%E2%9C%94-brightgreen)
![Lint](https://img.shields.io/badge/lint-0%20errors-brightgreen)
![Code Style](https://img.shields.io/badge/code%20style-prettier-FF69B4?logo=prettier&logoColor=white)

### 社区徽章

[![Contributing](https://img.shields.io/badge/contributions-welcome-339933?logo=github)](./CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code%20of%20conduct-Contributor%20Covenant-FF69B4)](./CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-report%20privately-9C27B0?logo=githubsecurityadvisories)](./SECURITY.md)
[![Homepage](https://img.shields.io/badge/homepage-matrix.yyc3.top-1DA1F2)](https://matrix.yyc3.top)

## 🌟 项目简介

YYC3-Mobile-Intelligent-AI-System 是一个**双独立、可选组合**的 AI Agent-Skills 生态系统，融合中国古典治理智慧与现代 AI 架构：

- **AI Family** — 8 位人格化智能体，各自拥有独特情感基调与专业技能（PDAMR 认知循环）
- **Dynasty-Framework** — 三省六部治理框架，12 位朝堂 Agent 分权制衡（圣旨协议）
- **Dual Architecture Bridge** — 双架构可选桥接，Family 与 Dynasty 独立运行或协同工作
- **A2A Protocol** — Agent Cards 注册/发现 + TaskManager 任务生命周期管理
- **35 Skills** — 7 大类别技能生态，MCP 兼容设计
- **9 UI Bindings** — 响应式绑定层 + 6 React 组件 + i18n

## 🏗️ 架构可视化

```mermaid
flowchart TB
    subgraph UI["🟢 family-ui (表现层)"]
        UI1[AIFamilyPage 时钟环形布局]
        UI2[9 Bindings · 6 React 组件]
        UI3[i18n 多语言]
    end
    subgraph Agents["🟠 family-agents"]
        F[8 Family Agents<br/>PDAMR 认知循环]
    end
    subgraph Skills["🟡 family-skills"]
        S[35 Skills · 7 类]
    end
    subgraph Bridge["🟣 dynasty-bridge"]
        B[DynastyFamilyBridge<br/>DynastyOrchestrator]
    end
    subgraph Dynasty["🔵 dynasty-core"]
        D[12 Dynasty Agents<br/>三省六部 · 圣旨协议]
    end
    subgraph A2A["⚪ a2a-adapter"]
        A[AgentCardRegistry<br/>TaskManager]
    end
    subgraph Core["🔴 family-core (基础引擎层)"]
        C1[MessageBus 消息总线]
        C2[AgentManager 编排]
        C3[ModelRouter 多模型路由]
        C4[Security 安全四模块]
        C5[StorageManager 存储]
    end

    UI --> F
    UI --> B
    UI --> A
    F --> S
    F --> Core
    S --> Core
    D --> Core
    B --> D
    B --> F
    A --> Core
```

### 依赖链

```
family-core → family-agents → family-skills
family-core → dynasty-core  → dynasty-bridge → family-ui
family-core → a2a-adapter
```

### 模块导航

| Package | 职责 | 核心模块 |
|---------|------|----------|
| [`@yyc3/family-core`](./packages/family-core/) | 核心引擎 | MessageBus · AgentManager · ModelRouter · Security · Storage |
| [`@yyc3/family-agents`](./packages/family-agents/) | 8 位家人 | PDAMR 认知循环 · FamilyBaseAgent |
| [`@yyc3/family-skills`](./packages/family-skills/) | 35 技能 | NLU/分析/预测/推荐/编排/安全/质量/创意 |
| [`@yyc3/family-ui`](./packages/family-ui/) | 表现层 | AIFamilyPage · Bindings · i18n · theme |
| [`@yyc3/dynasty-core`](./packages/dynasty-core/) | 朝堂引擎 | 12 Agent · DynastyMessageBus · Edict |
| [`@yyc3/dynasty-bridge`](./packages/dynasty-bridge/) | 桥接 | DynastyFamilyBridge · DynastyOrchestrator |
| [`@yyc3/a2a-adapter`](./packages/a2a-adapter/) | A2A 协议 | AgentCardRegistry · TaskManager |

## 🚀 快速开始

### 环境要求

- Node.js ≥ 20.0.0（CI 使用 22）
- pnpm ≥ 11.0.0（`packageManager: pnpm@11.5.3`）

### 安装与验证

```bash
git clone https://github.com/YYC-Cube/YYC3-Mobile-Intelligent-AI-System.git
cd YYC3-Mobile-Intelligent-AI-System
pnpm install

# 全量验证（与 CI 一致）
pnpm typecheck   # 7 包 tsc --noEmit 零错误
pnpm lint        # ESLint 0 errors
pnpm test        # 54 文件 1121 测试全绿
pnpm build       # 按依赖顺序构建 7 包
```

### 环境配置

```bash
cp .env.example .env   # 填入 OPENAI_API_KEY 等（勿提交）
```

## 👥 AI Family 八位家人

| 成员 | 角色 | 情感基调 | 技能领域 |
|------|------|----------|----------|
| 👂 言启·千行 | 导航员 | warm | NLU |
| 🧠 语枢·万物 | 思考者 | scholarly | Analysis |
| 🔮 预见·先知 | 预言家 | calm | Prediction |
| ⭐ 千里·伯乐 | 推荐官 | inspiring | Recommendation |
| 🛡️ 智云·守护 | 安全官 | stern | Security |
| ⚖️ 格物·宗师 | 质量官 | scholarly | Quality |
| 🎨 创想·灵韵 | 创意官 | creative | Creative |
| ⚙️ 元启·天枢 | 总指挥 | sharp | Orchestration |

## ⚔️ Dynasty-Framework 三省六部

```mermaid
flowchart LR
    EMP[👑 皇帝 Emperor<br/>最高决策] --> TZ[🤴 太子 Taizi 储君代理]
    EMP --> ZS[中书省 草拟政令]
    ZS --> MX[门下省 审核封驳]
    MX --> SS[尚书省 执行分发]
    SS --> HB[户部 财税统计]
    SS --> LB[礼部 礼仪标准]
    SS --> BB[兵部 资源调度]
    SS --> XB[刑部 审计合规]
    SS --> GB[工部 工程构建]
    SS --> LBH[吏部 人事管理]
    EMP --> ZC[早朝官 朝会协调]
```

## 🛡️ 安全模块（OWASP Agentic Top 10 对齐）

- **OutputValidator** — Agent 输出验证网关（AG03）
- **RateLimiter** — 请求频率限制（AG10）
- **AuditLogger** — 全链路审计日志（AG08）
- **SkillSandbox** — Skill 执行沙箱（AG05）

详见 [SECURITY.md](./SECURITY.md)。

<!-- yyc3:architecture -->
## 🧭 图标可视化架构

```text
┌──────────────────────────────────────────────────────────────┐
│  🟢 family-ui         表现层 · React 组件 · i18n · Bindings      │
├──────────────────────────────────────────────────────────────┤
│  🟠 family-agents     Family Agents · PDAMR 认知循环            │
│  🟡 family-skills     Skills 分类与能力库                        │
├──────────────────────────────────────────────────────────────┤
│  🟣 dynasty-bridge ──▶ 🔵 dynasty-core  王朝编排与圣旨协议       │
│  ⚪ a2a-adapter       AgentCard 注册 · 任务管理                  │
├──────────────────────────────────────────────────────────────┤
│  🔴 family-core       MessageBus · AgentManager · ModelRouter    │
└──────────────────────────────────────────────────────────────┘
```

- **表现层**：`packages/family-ui` 提供组件、绑定与 i18n。
- **能力层**：`family-agents` + `family-skills` 组织智能体与技能。
- **编排层**：`dynasty-bridge` 连接 `dynasty-core`，`a2a-adapter` 提供 A2A 协议适配。
- **基础层**：`family-core` 提供消息总线、Agent 管理、模型路由与安全模块。


## 📚 文档导航

| 类别 | 文档 | 说明 |
|------|------|------|
| 开发 | [开发者文档中心](./docs/developer/README.md) | 快速开始 · 架构 · 构建 · 测试 · 调试 · 发布 · FAQ |
| 规范 | [AGENTS.md](./AGENTS.md) | AI Agent 开发指引 |
| 规范 | [团队标规文档](./docs/YYC3-团队通用-标规文档/) | 五维驱动 · 开发标准 · 标头标尾 · 文档闭环 |
| 规范 | [开发者指南](./docs/YYC3-团队通用-开发指南/) | 快速入门 · 架构总纲 · 插件 · 编码 · 测试 |
| 治理 | [CHANGELOG.md](./CHANGELOG.md) | 版本变更记录 |
| 治理 | [项目闭环验收系统](./docs/YYC3-项目闭环-验收系统/) | 闭环验收流程 |
| 生态 | [YYC3-ECOSYSTEM-ARCHITECTURE.md](./docs/YYC3-ECOSYSTEM-ARCHITECTURE.md) | 生态架构 |
| 生态 | [NVIDIA Skills](./docs/NVIDIA-Skills.md) | NVIDIA Skills 桥接 |
| 社区 | [CONTRIBUTING.md](./CONTRIBUTING.md) | 贡献指南 |
| 社区 | [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) | 行为准则 |
| 安全 | [SECURITY.md](./SECURITY.md) | 安全政策 |

各 Package 独立文档：`packages/<name>/README.md`。

## 📊 项目数据

| 指标 | 数值 |
|------|------|
| Packages | 7 |
| 源文件 | 315 TypeScript（标头合规 315/315） |
| 测试 | **1121**（54 文件）+ 集成测试 10 |
| Agent | 20（8 Family + 12 Dynasty） |
| Skills | 35 |
| UI Bindings | 9 |
| React 组件 | 6 |
| 安全模块 | 4（OWASP Agentic Top 10 对齐） |

## 🤝 贡献

欢迎贡献！请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)（开发流程/分支规范/新增 Agent·Skill·Binding 指南）与 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

<!-- yyc3:dev-docs -->
## 📚 开发文档

| 文档 | 说明 |
| --- | --- |
| [00-项目现状审核报告](docs/yyc3-top-20261224/00-项目现状审核报告.md) | 基线、文档/CI/安全现状审核 |
| [01-任务规划与节点目标](docs/yyc3-top-20261224/01-任务规划与节点目标.md) | 目标、节点与验收标准 |
| [02-执行日志与进度跟踪](docs/yyc3-top-20261224/02-执行日志与进度跟踪.md) | 实施记录与验证证据 |
| [03-总结文档与状态同步](docs/yyc3-top-20261224/03-总结文档与状态同步.md) | 交付总结、残留与交接 |

社区规范：[贡献指南](CONTRIBUTING.md) · [行为准则](CODE_OF_CONDUCT.md) · [安全政策](SECURITY.md) · [许可证](LICENSE)


## 📄 License

[Apache-2.0](./LICENSE) © 2026 YanYuCloudCube™

---

🌹 **YYC³ AI Family** — 人从众曌众从人 · 亦师亦友亦伯乐

永久开源 · 感恩前行 · [matrix.yyc3.top](https://matrix.yyc3.top)

<!-- CHECKPOINT id="ckpt_mxyxrsub_nztm30" time="2026-12-22T16:46:41.603Z" note="auto" fixes=0 questions=0 highlights=0 sections="" -->

---

> ***YanYuCloudCube***
> *言启象限 | 语枢未来*
> *Words Initiate Quadrants, Language Serves as Core for Future*
> *万象归元于云枢 | 深栈智启新纪元*
