# Changelog

All notable changes to YYC³ MovPlug-AI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-12

### Added

#### 核心引擎 (`@yyc3/family-core`)
- `MessageBus` 事件驱动消息总线
- `ToolRegistry` 工具注册中心
- `BaseModelAdapter` 抽象模型适配器 (模板方法模式)
- `OpenAIAdapter` OpenAI API 适配器 (补全/聊天/嵌入/流式)
- `ModelRouter` 多模型策略路由 (RoundRobin/LeastLoaded/Capability)
- `BaseAgent` 抽象 Agent 基类
- `AgentManager` Agent 生命周期管理
- `AgentOrchestrator` 工作流编排 (决策/并行/合并节点)
- `MultiModelManager` 多模型管理器
- `OutputValidator` 输出验证网关 (OWASP AG03)
- `RateLimiter` 请求频率限制 (OWASP AG10)
- `AuditLogger` 全链路审计日志 (OWASP AG08)
- `SkillSandbox` Skill 执行沙箱 (OWASP AG05)
- `TrustGuard` 信任守护
- `UserSovereignty` 用户主权
- `StorageManager` 统一存储管理 (IndexedDB/LocalStorage)
- `Metrics` 指标收集 (Counter/Histogram/Gauge)
- `PlatformAdapter` 平台适配层

#### 智能体 (`@yyc3/family-agents`)
- `FamilyBaseAgent` 家人 Agent 基类
- `AgentPersona` 人格定义系统
- `PDAMRCycle` 五阶段认知循环 (感知-决策-行动-记忆-反思)
- 8 位家人 Agent: 千行/万物/先知/伯乐/天枢/守护/宗师/灵韵

#### 技能生态 (`@yyc3/family-skills`)
- `FamilySkillRegistry` 技能注册中心
- `MCPSkillBridge` MCP 协议桥接 (HTTP/SSE Transport, JSON-RPC 2.0)
- `SkillManifest` 技能清单
- 9 类 63 个技能 (NLU/分析/预测/推荐/编排/质量/安全/创意/朝堂)
- 16 个 Family 专属技能 (每位家人 2 个)
- 12 个 Dynasty 专属技能 (朝堂 Agent 各 1 个)
- `FamilySkillRegistry.updateSkill()` 技能热更新
- `FamilySkillRegistry.importSkill()` / `importFromExternal()` 技能导入
- `FamilySkillRegistry.exportSkill()` 技能导出

#### 治理框架 (`@yyc3/dynasty-core`)
- `DynastyBaseAgent` 朝堂 Agent 基类
- 12 位朝堂 Agent (皇帝/太子/三省/六部/早朝官)
- `DynastyMessageBus` 朝堂消息总线
- `EdictMessage` 圣旨协议
- `HonorsSystem` 勋章体系

#### 桥接层 (`@yyc3/dynasty-bridge`)
- `DynastyFamilyBridge` 双架构映射
- `DynastyOrchestrator` 混合编排器
- `UnifiedTaskManager` 统一任务管理器

#### UI 表现层 (`@yyc3/family-ui`)
- 9 个响应式数据绑定 (Family/Chat/Home/AI/Auth/Dashboard/Emotion/Achievement/I18n)
- 6 个 React 组件 (AIAssistant/FamilyChat/FamilyHome/DynastyDashboard/EmotionRipple/AchievementPanel)
- `ThemeManager` 主题系统 (CSS 变量注入)
- `AuthBinding` Token 认证 + localStorage 会话持久化
- `LocalPersister` 本地持久化封装

#### 基础设施
- pnpm monorepo 工作区
- CI/CD: GitHub Actions (lint → typecheck → test → build)
- Release: Changesets 自动化发布
- Issue/PR 模板
- Apache-2.0 开源许可

### Tests

- 716 测试 (31 测试文件)
- 覆盖 6 个 package, 所有核心模块
- 包含专属技能导入/导出测试
