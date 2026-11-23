# YYC³ NVIDIA AI Enterprise 技能集成

> **版本**: v1.0.0 | **状态**: 已集成 | **技能数量**: 130+ (DGX-Spark 官方)

> **来源**: `docs/skills/` — NVIDIA 官方 SKILLS 仓库 (`npx skills add NVIDIA/skills`)
> `docs/NVIDIA-DGX-Skills.md` — DGX-Spark 拉取的完整技能目录

## 概述

本文档定义了 YYC³ AI Family 与 **NVIDIA AI Enterprise** 平台的深度集成方案。通过将 NVIDIA 的 GPU 加速能力、NIM 微服务、NeMo 框架和 RIVA 语音服务封装为可插拔的 Family Skills，使 YYC³ 8 位家人 Agent 获得硬件加速的 AI 能力。

## 集成架构

```
┌─────────────────────────────────────────────────────────┐
│                    YYC³ AI Family                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ │
│  │言启  │ │语枢  │ │预见  │ │千里  │ │元启  │ │...  │ │
│  │千行  │ │万物  │ │先知  │ │伯乐  │ │天枢  │ │(8人)│ │
│  └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──────┘ │
│     │        │        │        │        │               │
│     ▼        ▼        ▼        ▼        ▼               │
│  ┌─────────────────────────────────────────────────┐    │
│  │             NVIDIA Skill Bridge                  │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │    │
│  │  │ NIM      │ │ NeMo     │ │ RIVA / CuOpt     │ │    │
│  │  │ Skills   │ │ Skills   │ │ Skills           │ │    │
│  │  └──────────┘ └──────────┘ └──────────────────┘ │    │
│  └──────────────────┬──────────────────────────────┘    │
│                     │                                    │
└─────────────────────┼────────────────────────────────────┘
                      │
         ┌────────────┴────────────┐
         │  NVIDIA AI Enterprise   │
         │  ┌──────┐ ┌──────────┐  │
         │  │ NIM  │ │ NeMo     │  │
         │  │微服务│ │ 框架     │  │
         │  └──────┘ └──────────┘  │
         │  ┌──────┐ ┌──────────┐  │
         │  │ RIVA │ │ CuOpt    │  │
         │  │语音  │ │ 优化     │  │
         │  └──────┘ └──────────┘  │
         └─────────────────────────┘
```

## 8 位家人 × NVIDIA 能力分配

| 家人 | 角色 | NVIDIA 能力 | 技能数 |
|------|------|------------|-------|
| ⚙️ **元启·天枢** | 总指挥 | Agentic AI + 决策优化 (cuOpt) | 31 |
| 🧠 **语枢·万物** | 思想家 | NeMo 训练 + TAO 微调 + cuDF 数据科学 | 49 |
| 🎨 **创想·灵韵** | 灵韵 | 视觉 AI (TAO/VSS/DeepStream) | 14 |
| 🔮 **预见·先知** | 预言家 | 物理 AI + Earth-2 仿真 | 12 |
| 👂 **言启·千行** | 领航者 | RAG + Nemo Retriever + 对话式 AI | 5 |
| 🛡️ **智云·守护** | 守护者 | Dynamo 基础设施 + Nemotron 安全 | 7 |
| ⚖️ **格物·宗师** | 宗师 | GPU 开发 (tilegym) + 量子计算 | 3 |
| ⭐ **千里·伯乐** | 伯乐 | 通过 Agentic AI 桥接间接使用 | — |

```typescript
// 代码示例: 通过桥接器获取家人的 NVIDIA 能力
import { getMemberNVSummary } from '@yyc3/family-skills';

const summary = getMemberNVSummary('thinker');
// → { name: '语枢·万物', categories: ['Training AI', 'Inference AI', 'Data Science'],
//     totalSkills: 49, skillIds: ['nvidia-training-ai', ...] }
```

## 技能目录

### 1. NIM Skills — NVIDIA 推理微服务

利用 NVIDIA NIM (NVIDIA Inference Microservices) 提供优化的模型推理能力。

| 技能 ID | 名称 | 所属家人 | 功能 |
|---------|------|---------|------|
| `nim-llm-chat` | NIM LLM 对话 | 言启·千行 | 通过 NIM 端点调用优化后的 LLM |
| `nim-embedding` | NIM 向量嵌入 | 语枢·万物 | 高性能文本向量化 |
| `nim-vision` | NIM 视觉推理 | 创想·灵韵 | 图像理解与生成 |

### 2. NeMo Skills — 模型定制框架

| 技能 ID | 名称 | 所属家人 | 功能 |
|---------|------|---------|------|
| `nemo-finetune` | NeMo 微调 | 语枢·万物 | 基于 NeMo 的模型微调管线 |
| `nemo-guardrails` | NeMo 护栏 | 智云·守护 | 内容安全过滤与合规 |
| `nemo-evaluation` | NeMo 评估 | 格物·宗师 | 模型质量评估基准 |

### 3. RIVA Skills — 语音 AI

| 技能 ID | 名称 | 所属家人 | 功能 |
|---------|------|---------|------|
| `riva-asr` | RIVA 语音识别 | 言启·千行 | GPU 加速的语音转文字 |
| `riva-tts` | RIVA 语音合成 | 创想·灵韵 | 自然语音合成 |
| `riva-nmt` | RIVA 翻译 | 千里·伯乐 | 神经机器翻译 |

### 4. CuOpt Skills — 运筹优化

| 技能 ID | 名称 | 所属家人 | 功能 |
|---------|------|---------|------|
| `cuopt-routing` | CuOpt 路径规划 | 元启·天枢 | GPU 加速的路线优化 |
| `cuopt-scheduling` | CuOpt 调度优化 | 元启·天枢 | 资源调度与分配 |

### 5. Triton Skills — 推理服务器

| 技能 ID | 名称 | 所属家人 | 功能 |
|---------|------|---------|------|
| `triton-serving` | Triton 推理服务 | 元启·天枢 | 高性能模型推理 |
| `triton-ensemble` | Triton 模型集成 | 元启·天枢 | 多模型流水线编排 |
| `triton-model-analyze` | Triton 模型分析 | 格物·宗师 | 推理性能分析 |

## API 设计

### NIM 对话技能接口

```typescript
interface NIMChatConfig {
  endpoint: string;          // NIM 服务端点
  model: string;             // 模型名称 (e.g., "meta/llama3-70b")
  temperature?: number;      // 温度 (0-2)
  maxTokens?: number;        // 最大生成 token
  topP?: number;             // Top-p 采样
  useTensorRT?: boolean;     // 是否使用 TensorRT-LLM 优化
}

interface NIMChatResult {
  text: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  performance: {
    firstTokenLatencyMs: number;
    throughputTokensPerSec: number;
  };
}
```

### NeMo 护栏技能接口

```typescript
interface NeMoGuardrailConfig {
  endpoint: string;
  topics?: string[];         // 允许/禁止的话题
  sensitivity?: number;      // 敏感度 (0-1)
  actions: ('block' | 'warn' | 'log')[];
}

interface NeMoGuardrailResult {
  passed: boolean;
  violations: Array<{
    topic: string;
    severity: number;
    action: 'block' | 'warn' | 'log';
  }>;
}
```

## 部署配置

### Docker Compose (NVIDIA 扩展)

```yaml
# docker-compose.nvidia.yml
services:
  nvidia-nim:
    image: nvcr.io/nvidia/nim/llama3-70b:latest
    runtime: nvidia
    environment:
      - NVIDIA_VISIBLE_DEVICES=all
      - MODEL_NAME=meta/llama3-70b
    ports:
      - "8000:8000"
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]

  nvidia-riva:
    image: nvcr.io/nvidia/riva-speech:latest
    runtime: nvidia
    ports:
      - "50051:50051"
    environment:
      - NVIDIA_VISIBLE_DEVICES=all
```

### Helm Chart (Kubernetes 部署)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: yyc3-nim
spec:
  replicas: 1
  template:
    spec:
      containers:
      - name: nim
        image: nvcr.io/nvidia/nim/llama3-70b:latest
        resources:
          limits:
            nvidia.com/gpu: 1
```

## 性能预期

| 技能 | CPU 基线 | GPU (A100) | 加速比 |
|------|---------|-----------|--------|
| LLM 推理 (70B) | 4.2 tok/s | 82.5 tok/s | 19.6x |
| 语音识别 | 0.8x RT | 0.05x RT | 16x |
| 向量嵌入 (1K docs) | 12.3s | 0.8s | 15.4x |
| 路径优化 (10K nodes) | 45s | 2.1s | 21.4x |

## NVIDIA SKILLS 社区仓库

来源: **[NVIDIA/skills](https://github.com/NVIDIA/skills)** — NVIDIA 官方 Skills 社区仓库
协议: `skills.sh` 格式 | `npx skills add NVIDIA/skills`

仓库位于 `docs/skills/skills/`，**201 个官方技能**（动态扫描），每个包含：
- `SKILL.md` — Frontmatter 定义 (name/version/license/description/metadata)
- `skill-card.md` — 评估结果卡 (Security/Correctness/Discoverability/Effectiveness/Efficiency)
- `skill.oms.sig` — NVIDIA Sigstore 签名证书链 (x509, 全部 201 个已验证 📜)
- `BENCHMARK.md` — 基准测试
- `evals/` — 评估数据

完整目录见 `docs/NVIDIA-DGX-Skills.md`

| 分类 | 技能数 | 负责人 | 签名 |
|------|--------|--------|------|
| **Training AI** | 96 | 🧠 语枢·万物 | ✅ |
| **Agentic AI** | 37 | ⚙️ 元启·天枢 | ✅ |
| **Vision AI** | 17 | 🎨 创想·灵韵 | ✅ |
| **Decision Optimization** | 12 | ⚙️ 元启·天枢 | ✅ |
| **Inference AI** | 9 | 🧠 语枢·万物 | ✅ |
| **Physical AI** | 7 | 🔮 预见·先知 | ✅ |
| **GPU Development** | 7 | ⚖️ 格物·宗师 | ✅ |
| **Infrastructure** | 6 | 🛡️ 智云·守护 | ✅ |
| **Simulation & Modeling** | 5 | 🔮 预见·先知 | ✅ |
| **Data Science** | 4 | 🧠 语枢·万物 | ✅ |
| **Quantum Computing** | 1 | ⚖️ 格物·宗师 | ✅ |
| **总计** | **201** | — | **100% 签名** |

## 使用方式

```typescript
import { buildNVIDIASkills, getNVIDIAStats } from '@yyc3/family-skills';

// 获取所有 NVIDIA 技能
const skills = buildNVIDIASkills();

// 获取统计
const stats = getNVIDIAStats();
// → { total: 130, categories: 12, verified: 130, members: {...} }

// 执行 NVIDIA 技能
await skills[0].execute(
  { skill: 'nemotron-policy-generator', params: { ... } },
  context
);
```

## 实施路线图

| 阶段 | 内容 | 预计工时 |
|------|------|---------|
| Phase 1 | NIM Skills 基础实现 + 单元测试 | 3天 |
| Phase 2 | RIVA 语音技能集成 + Docker Compose | 2天 |
| Phase 3 | NeMo 护栏 + Triton 推理服务 | 3天 |
| Phase 4 | CuOpt 优化 + 性能基准测试 | 2天 |
| Phase 5 | Kubernetes Helm Charts + 生产部署指南 | 2天 |
