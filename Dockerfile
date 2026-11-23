# ===========================================
# YYC³ Family Core — 生产 Dockerfile
# 多阶段构建：builder → runner
# ===========================================

# ---- Stage 1: 构建环境 ----
FROM node:22-alpine AS builder
LABEL stage=builder

WORKDIR /app

# pnpm 安装
RUN corepack enable && corepack prepare pnpm@11 --activate

# 依赖缓存层（利用 Docker layer caching）
COPY pnpm-lock.yaml pnpm-workspace.yaml ./
COPY package.json ./
COPY packages/family-core/package.json ./packages/family-core/
COPY packages/a2a-adapter/package.json ./packages/a2a-adapter/

RUN pnpm install --frozen-lockfile --prod

# 复制源码并构建
COPY packages/family-core/ ./packages/family-core/
RUN cd packages/family-core && npx tsc

# ---- Stage 2: 运行环境 ----
FROM node:22-alpine AS runner
LABEL description="YYC³ Family Core Engine"

WORKDIR /app

# 安全：非 root 用户
RUN addgroup -S yyc3 && adduser -S yyc3 -G yyc3

# 只复制编译产物和运行时依赖
COPY --from=builder /app/packages/family-core/dist ./dist
COPY --from=builder /app/packages/family-core/node_modules ./node_modules
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/family-core/package.json ./package.json

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:${PORT:-3000}/health', r => { process.exit(r.statusCode === 200 ? 0 : 1) }).on('error', () => process.exit(1))"

# 安全：降低权限
USER yyc3

# 环境变量
ENV NODE_ENV=production
ENV LOG_FORMAT=json
ENV LOG_LEVEL=info

# 暴露端口
EXPOSE ${PORT:-3000}

# 启动
CMD ["node", "dist/index.js"]
