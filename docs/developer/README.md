---
file: README.md
title: YYC³ MovPlug-AI 开发者文档中心 — 目录索引
description: MovPlug-AI 开发者文档中心 — 快速开始、架构说明、构建测试、调试、发布与常见问题的统一入口
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-23
updated: 2026-12-23
status: stable
tags: [index, guide, developer, navigation]
category: guide
language: zh-CN
audience: developers,devops
complexity: basic
project: yyc3-movplug-ai
phase: development
---

# YYC³ MovPlug-AI 开发者文档中心 — 目录索引

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 一、目录职责

本目录存放 **MovPlug-AI（本仓库）专属开发者文档**：快速开始、项目结构、架构说明、构建与测试、调试、发布流程与常见问题。团队级通用规范见 `docs/YYC3-团队通用-标规文档/` 与 `docs/YYC3-团队通用-开发指南/`，两处冲突时以团队标规为准。

## 二、文档清单

| 序号 | 文档 | 说明 | 版本 | 状态 |
| ---- | ---- | ---- | ---- | ---- |
| 01 | [快速开始](./01-快速开始.md) | 环境搭建、安装、验证与首个 Skill | v1.0.0 | stable |
| 02 | [环境配置](./02-环境配置.md) | 环境变量、密钥管理与多模型接入 | v1.0.0 | stable |
| 03 | [项目结构](./03-项目结构.md) | Monorepo 布局、包职责与依赖链 | v1.0.0 | stable |
| 04 | [架构说明](./04-架构说明.md) | 数据流、消息总线、编排与双架构 | v1.0.0 | stable |
| 05 | [构建与测试](./05-构建与测试.md) | 构建顺序、测试体系、覆盖率与质量门禁 | v1.0.0 | stable |
| 06 | [调试指南](./06-调试指南.md) | 日志、追踪、常见错误与排查路径 | v1.0.0 | stable |
| 07 | [发布流程](./07-发布流程.md) | Changesets 版本管理、CI/CD 与发布检查单 | v1.0.0 | stable |
| 08 | [常见问题 FAQ](./08-常见问题.md) | 安装、构建、测试、CI 高频问题速查 | v1.0.0 | stable |

## 三、阅读顺序建议

| 场景 | 建议顺序 |
| ---- | -------- |
| 新人第一天 | 01 → 03 → 05 |
| 要理解架构 | 04 → 03 |
| 要新增 Skill/Agent | 01 §4 → 03 → 05 |
| 要发版 | 07 → 05 |
| 遇到报错 | 06 → 08 |

## 四、质量门禁（与 CI 一致）

```bash
pnpm typecheck   # 7 包 tsc --noEmit 零错误
pnpm lint        # ESLint 0 errors
pnpm test        # 54 文件 1121 测试全绿
pnpm build       # 依赖序构建 7 包
node scripts/check-family-header.cjs   # 315/315 标头合规
```

## 五、配套目录

- [团队通用-标规文档](../YYC3-团队通用-标规文档/README.md) — 团队强制标准与红线条款
- [团队通用-开发指南](../YYC3-团队通用-开发指南/README.md) — 开发者落地指南
- [项目闭环-验收系统](../YYC3-项目闭环-验收系统/) — 闭环验收流程

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-12-23 | 新建开发者文档中心，纳入 8 篇文档与质量门禁 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
