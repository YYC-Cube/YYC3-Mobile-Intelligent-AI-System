<!--
  ============================================================
  YYC³ AI Family — 人从众曌众从人
  亦师亦友亦伯乐 · 一言一语一协同
  ============================================================
  Document: YYC³ 协议界限与许可矩阵
  Version : v1.0.0
  ============================================================
-->

# YYC³ 协议界限与许可矩阵

> 明确各项目的法律边界、商业可用性与二次开发权利

---

## 一、包许可证一览

| 包名 | 协议 | 发布 | 来源 |
|------|------|------|------|
| `@yyc3/family-core` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/family-agents` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/family-skills` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/dynasty-core` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/dynasty-bridge` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/family-ui` | Apache-2.0 | 公开发布 | 自研 |
| `@yyc3/a2a-adapter` | Apache-2.0 | 公开发布 | 自研 |
| NVIDIA Skills (201) | Apache-2.0 AND CC-BY-4.0 | NVIDIA 官方 | `docs/skills/` |

## 二、依赖协议审计

| 依赖 | 协议 | 兼容性 |
|------|------|--------|
| `eventemitter3` | MIT | ✅ 兼容 Apache-2.0 |
| `js-yaml` | MIT | ✅ 兼容 |
| `zustand` | MIT | ✅ 兼容 |
| `@tanstack/react-query` | MIT | ✅ 兼容 |
| `ioredis` | MIT | ✅ 兼容 |
| `react` / `react-dom` | MIT | ✅ 兼容 |
| `lucide-react` | ISC | ✅ 兼容 |
| `@opentelemetry/api` | Apache-2.0 | ✅ 同协议 (可选) |
| `typescript` (dev) | Apache-2.0 | ✅ 同协议 |

## 三、跨包通信协议

| 方向 | 协议 | 说明 |
|------|------|------|
| Family ↔ Dynasty | `dynasty-bridge` TypeScript 接口 | 双架构桥接 |
| Family ↔ A2A | A2A Agent Card + Task 协议 | 标准 A2A |
| Family ↔ MCP | MCPSkillBridge | MCP 协议 |
| Family ↔ NVIDIA | `nvidia-bridge.ts` | 技能发现 + 签名验证 |
| Dynasty 内部 | Edict Protocol (JSON/Redis) | 三省六部通信 |

## 四、端口分配 (XXYYZ 标准)

| 服务 | 端口 | 说明 |
|------|------|------|
| `family-core` HTTP | `3000` | Health + Metrics |
| NIM 推理 | `8000` | NVIDIA NIM |
| RIVA 语音 | `50051` | gRPC |
| NeMo 护栏 | `8001` | HTTP |
| Redis | `6379` | 缓存 |

## 五、商业使用边界

| 场景 | 允许 | 条件 |
|------|------|------|
| 企业内部使用 | ✅ | 无需额外授权 |
| 商业产品集成 | ✅ | Apache-2.0 协议，需保留版权声明 |
| 二次分发修改 | ✅ | 保留原版权 + 变更说明 |
| NVIDIA Skills 使用 | ✅ | CC-BY-4.0 + Apache-2.0，需署名 NVIDIA |
| 商标 "YYC³" 使用 | ❌ | 保留商标权，需书面授权 |
| 情感徽章使用 | ✅ | 非商业用途无需授权，商业用途请联系 |

---

<p align="center">🌹 YYC³ AI Family · 人从众曌众从人 · 永久开源 · Apache-2.0</p>
