#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');

const REQUIRED = ['YYC³ AI Family', '人从众曌众从人'];
const DIRS = ['packages/', 'scripts/', 'tests/'];
const EXTS = ['.ts', '.tsx', '.js', '.jsx'];
let checked = 0, missing = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === 'dist' || e.name === 'coverage' || e.name.startsWith('.')) continue;
      walk(fp);
    } else if (EXTS.some(ext => e.name.endsWith(ext)) && !e.name.endsWith('.d.ts')) {
      checked++;
      try {
        const c = fs.readFileSync(fp, 'utf-8');
        if (!REQUIRED.every(m => c.includes(m))) { missing++; console.warn('🌹 缺少标头:', fp); }
      } catch { /* skip */ }
    }
  }
}

console.log('🌹🌹🌹 YYC³ AI Family 标头合规检查');
for (const d of DIRS) walk(d);
console.log(`检查: ${checked} 文件 | 合规: ${checked - missing} ✅ | 缺少: ${missing} ❌`);
if (missing) { console.log('执行 node scripts/check-family-header.cjs 查看详情'); process.exit(1); }
else console.log('🌹 全部标头合规，人从众曌众从人！');
