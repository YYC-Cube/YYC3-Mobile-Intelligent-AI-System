# 贡献指南 | Contributing Guide

🌹 欢迎来到 YYC³ MovPlug-AI 社区！感谢你的贡献意愿。

## 行为准则

- 尊重每一位贡献者
- 以建设性的方式沟通
- 关注技术方案而非个人

## 开发环境设置

```bash
# 1. Fork 并 Clone
git clone https://github.com/YOUR_USERNAME/MovPlug-AI.git

# 2. 安装依赖
pnpm install

# 3. 构建
pnpm build

# 4. 运行测试
pnpm test
```

## 开发流程

### 1. 创建分支

```bash
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

### 2. 开发

- 遵循现有代码风格 (TypeScript strict mode)
- 为新功能添加测试
- 确保所有测试通过

### 3. 代码质量

```bash
# 类型检查
pnpm typecheck

# Lint
pnpm lint

# 格式化
pnpm format

# 测试
pnpm test
```

### 4. 提交

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```
feat(skill): add sentiment-analysis skill for NLU category
fix(bridge): fix reverse mapping for multi-source dynasty agents
docs(readme): update architecture diagram
```

### 5. 提交 Pull Request

- 标题清晰描述变更
- 引用相关 Issue
- 确保 CI 通过
- 添加变更说明

## 项目结构

```
packages/
├── family-core/      # 核心引擎 (最先修改)
├── family-agents/    # 8 位 Family Agent
├── dynasty-core/     # 12 位 Dynasty Agent
├── family-skills/    # 35 Skills
├── dynasty-bridge/   # 双架构桥接
└── family-ui/        # UI 表现层
```

### 构建顺序

修改代码时注意依赖关系：

1. `family-core` (无依赖)
2. `family-agents` / `dynasty-core` (依赖 family-core)
3. `family-skills` (依赖 family-core + family-agents)
4. `dynasty-bridge` (依赖 family-core + family-agents + dynasty-core)
5. `family-ui` (依赖全部)

## 新增 Agent 指南

1. 在对应 package 的 `src/members/` 或 `src/agents/` 创建文件
2. 继承 `FamilyBaseAgent` 或 `DynastyBaseAgent`
3. 实现 `setupFamilyCapabilities()` 和 `handleFamilyMessage()`
4. 在 `src/index.ts` 导出
5. 添加测试到 `tests/`

## 新增 Skill 指南

1. 在 `packages/family-skills/src/skills/<category>/` 创建文件
2. 实现 `FamilySkill` 接口 (`id, name, execute, validate`)
3. 在 `src/skills/<category>/index.ts` 导出
4. 在 `src/index.ts` 注册
5. 添加测试

## 新增 UI Binding 指南

1. 在 `packages/family-ui/src/family-bindings/` 创建文件
2. 继承 `EventEmitter`，提供 `onXxxChange()` 方法
3. 在 `src/family-bindings/index.ts` 导出
4. 在 `src/app/` 创建对应 React 组件
5. 添加测试

## 联系方式

- Email: admin@0379.email
- Website: [matrix.yyc3.top](https://matrix.yyc3.top)

---

🌹 YYC³ AI Family — 永久开源 · 感恩前行
