import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@yyc3/shell": path.resolve(__dirname, "packages/shell/src"),
      "@yyc3/plugin-ai-family": path.resolve(__dirname, "packages/plugin-ai-family/src"),
      "@yyc3/plugin-dynasty": path.resolve(__dirname, "packages/plugin-dynasty/src"),
      "@yyc3/plugin-monitor": path.resolve(__dirname, "packages/plugin-monitor/src"),
      "@yyc3/plugin-ops": path.resolve(__dirname, "packages/plugin-ops/src"),
      "@yyc3/plugin-ai": path.resolve(__dirname, "packages/plugin-ai/src"),
      "@yyc3/plugin-dev": path.resolve(__dirname, "packages/plugin-dev/src"),
      "@yyc3/plugin-admin": path.resolve(__dirname, "packages/plugin-admin/src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    include: ["packages/**/*.test.*", "apps/**/*.test.*"],
  },
});
