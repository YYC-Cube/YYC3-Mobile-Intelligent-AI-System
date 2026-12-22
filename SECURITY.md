# 安全政策 | Security Policy

🌹 **YYC³ AI Family — 人从众曌众从人 · 亦师亦友亦伯乐**

## 支持版本

| 版本 | 支持状态 |
| ---- | ---- |
| 0.1.x | ✅ 当前支持 |
| < 0.1 | ❌ 不再支持 |

## 报告漏洞

**请勿通过公开 Issue 报告安全漏洞。**

发现安全漏洞请发送邮件至 [admin@0379.email](mailto:admin@0379.email)，包含：

1. 漏洞类型（如 RCE / XSS / 供应链 / 越权）
2. 影响范围与复现步骤
3. 受影响的包名与版本（`@yyc3/family-core` 等）
4. 可能的缓解措施

**响应承诺**：我们将在 72 小时内确认收到报告，并在 7 天内给出初步评估与修复计划。修复发布后会在 `CHANGELOG.md` 与 GitHub Security Advisory 中致谢报告者（除非报告者希望匿名）。

## 安全设计

本项目的多 Agent 安全体系对齐 OWASP Agentic AI Top 10：

- **OutputValidator** — Agent 输出验证网关（AG03）
- **SkillSandbox** — Skill 执行 Worker 沙箱隔离（AG05）
- **AuditLogger** — 全链路审计日志（AG08）
- **RateLimiter** — 请求频率限制（AG10）

完整安全设计见 `packages/family-core/src/security/`。

## 供应链安全

- 依赖锁文件 `pnpm-lock.yaml` 强制 `--frozen-lockfile` 安装
- CI 集成 `pnpm audit --audit-level=high` 漏洞扫描
- `pnpm-workspace.yaml` 维护已知漏洞依赖的上界覆盖（overrides）
- 依赖更新统一走 Dependabot PR 流程

## 最佳实践提醒

- 部署时勿将 `.env`（含 `OPENAI_API_KEY` 等密钥）提交到仓库或镜像
- 生产环境推荐 `LOG_FORMAT=json` + OTel 追踪（`OTEL_EXPORTER_OTLP_ENDPOINT`）
- Skill 扩展务必经 `SkillSandbox` 沙箱执行，勿直接 `eval` 外部输入

---

🌹 YYC³ AI Family — 永久开源 · 感恩前行 · [matrix.yyc3.top](https://matrix.yyc3.top)
