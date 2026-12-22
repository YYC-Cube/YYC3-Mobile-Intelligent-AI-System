import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/integration/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@yyc3/family-core': path.resolve(__dirname, 'packages/family-core/src/index.ts'),
      '@yyc3/family-agents': path.resolve(__dirname, 'packages/family-agents/src/index.ts'),
      '@yyc3/family-skills': path.resolve(__dirname, 'packages/family-skills/src/index.ts'),
      '@yyc3/dynasty-core': path.resolve(__dirname, 'packages/dynasty-core/src/index.ts'),
      '@yyc3/dynasty-bridge': path.resolve(__dirname, 'packages/dynasty-bridge/src/index.ts'),
      '@yyc3/family-ui': path.resolve(__dirname, 'packages/family-ui/src/index.ts'),
      '@yyc3/a2a-adapter': path.resolve(__dirname, 'packages/a2a-adapter/src/index.ts'),
    },
  },
});
