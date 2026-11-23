# 🌹 YYC³ (YanYuCloudCube) Monorepo — Developer Guide

> **Family Motto**: 人从众曌众从人 · 亦师亦友亦伯乐  
> **Dynasty Motto**: 三省以治，六部以行 (Rule with Three Councils, Execute with Six Ministries)

---

## Repository Structure

```
Mobile-Intelligent-AI-System/
├── packages/
│   ├── family-core/        # 🔴 核心引擎 — 消息总线/模型路由/编排/安全/存储
│   ├── family-agents/      # 🟠 8 位家人 Agent — PDAMR 认知循环
│   ├── family-skills/      # 🟡 技能层 — 59 Skills + NVIDIA 201 桥接
│   ├── family-ui/          # 🟢 表现层 — React UI + AI 浮窗 + 主题系统
│   ├── dynasty-core/       # 🔵 朝堂引擎 — 12 朝臣 Agent (三省六部治理)
│   ├── dynasty-bridge/     # 🟣 双架构桥接 — Family ↔ Dynasty 双向映射
│   └── a2a-adapter/        # ⚪ A2A 协议 — Agent Cards + Task 管理
├── docs/                   # 项目文档 & NVIDIA Skills SDK
├── config/                 # Prometheus/Grafana 配置
└── scripts/                # 标头合规检查 & 自动注入
```

---

## Package Details

### family-core — 核心引擎

| 模块 | 文件 | 说明 |
|------|------|------|
| 引擎 | `engine/MessageBus.ts` | 优先级队列消息总线 + 背压机制 |
| 编排 | `orchestration/AgentManager.ts`, `AgentOrchestrator.ts` | Agent 生命周期 + 工作流编排 |
| 模型 | `orchestration/MultiModelManager.ts` | 多模型策略路由 (性能/成本/质量) |
| 安全 | `security/SkillSandbox.ts`, `AuditLogger.ts` | Worker 隔离 + 审计日志 |
| 存储 | `storage/StorageManager.ts` | 多后端存储 (Redis/Memory/File/IndexedDB) |
| 追踪 | `tracing/` | OTel 追踪 (可选依赖) |
| 架构 | `architecture/` | **五维评估引擎** + **五环自进化引擎** + **家族宪章** |
| 配置 | `config/EnvValidator.ts` | 启动时环境变量校验 |
| 守护 | `deps/process-guard.ts` | unhandledRejection/uncaughtException |

**测试**: 26 文件 | **TypeScript**: strict, ESM

### family-ui — 表现层

| 模块 | 说明 |
|------|------|
| `AIFamilyPage.tsx` | 主页面 — 时钟环形布局 + 8 位家人 |
| `ai-assistant/` | AI 浮窗 — 可拖拽/缩放 + 多语言 (zh-CN/en-US) |
| `ai-family/` | 功能组件 — Home/Chat/Music/Phone/Activity/Voice |
| `hooks/useI18n.ts` | 国际化 React Hook (2 语言) |
| `i18n/` | 语言包 (zh-CN.ts + en-US.ts) |
| `query/` | TanStack Query 集成层 |
| `family-bindings/` | Family/Dynasty 事件绑定 |

### a2a-adapter — A2A 协议

| 模块 | 说明 |
|------|------|
| `AgentCardRegistry.ts` | Agent 卡片注册/发现/心跳 |
| `TaskManager.ts` | 任务提交/队列/取消/超时/事件 |

---

## 双架构文化体系

### Family (AI Family) — 8 位家人

```
言启·千行 👂  语枢·万物 🧠  创想·灵韵 🎨  预见·先知 🔮
智云·守护 🛡️  格物·宗师 ⚖️  千里·伯乐 ⭐  元启·天枢 ⚙️
```

- 每人家族宪章定义于 `family-core/src/architecture/家族宪章.ts`
- 情感文化总铭: `docs/AI-FAmily-源码-资库/AI-FAmily-Agent-家人档案/YYC3-AI-FAmily-情感文化总铭.md`

### Dynasty (AI Dynasty) — 12 朝臣

- 三省六部治理体系: `docs/Dynasty-Framework/YYC3-Dynasty-Framework-文化勋章.md`
- 18 等级勋章体系
- 朝堂宪章: `dynasty-core/src/朝堂宪章.ts`

---

## 代码标头规范

所有源文件必须包含 YYC³ 家族标头：

```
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
```

检查: `node scripts/check-family-header.cjs`  
注入: `node scripts/add-family-header.cjs packages/<name>/src/`

---

## Archival Records

历史审查报告已归档至 `docs/archive/`:
- `01-项目技术架构深度审查报告.md` — 2026-06-12 初始审计
- `02-行业趋势与竞品技术分析报告.md` — 2026 行业趋势
- `03-优化建议与实施路线图.md` — S1-S12 修复路线
- `YYC3-MovPlug-AI-审核报告.md` — 全 Monorepo 审核

---

## 关键命令

```bash
# 类型检查
pnpm --filter @yyc3/family-core exec tsc --noEmit

# 测试
pnpm --filter @yyc3/family-core vitest run
pnpm --filter @yyc3/a2a-adapter vitest run

# 标头合规
node scripts/check-family-header.cjs

# 全量类型检查
for pkg in family-core dynasty-core a2a-adapter family-skills; do
  echo "$pkg: $(cd packages/$pkg && npx tsc --noEmit 2>&1 | grep 'error TS' | wc -l) errors"
done
```

---

## Support

- Homepage: https://matrix.yyc3.top
- Contact: admin@0379.email
- License: Apache-2.0

## 团队标准规范（SSOT 强制参照）

开发与文档产出必须参照 `~/YYC-Cube/YYC3-团队通用-标准规范/`（单一事实源 v2.0.0，总索引见其 README.md）：开发标准/文档闭环/验收提示词/多端适配/设计规范等均以此为准；本仓不自备规范副本，开源文档保留文化设计三要素（family.png 顶图/家族徽章/四行署名尾）。模板：`~/YYC-Cube/docs-kit/`。
