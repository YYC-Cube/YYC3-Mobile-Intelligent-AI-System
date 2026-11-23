#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');

const HEADER = `/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

`;

const REQUIRED = ['YYC³ AI Family', '人从众曌众从人'];
const DIRS = process.argv[2] ? [process.argv[2]] : ['packages/'];
const EXTS = ['.ts', '.tsx'];

let added = 0, skipped = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === 'dist' || e.name === 'coverage' || e.name.startsWith('.')) continue;
      walk(fp);
    } else if (EXTS.some(ext => e.name.endsWith(ext)) && !e.name.endsWith('.d.ts')) {
      try {
        const content = fs.readFileSync(fp, 'utf-8');
        if (REQUIRED.every(m => content.includes(m))) { skipped++; return; }
        fs.writeFileSync(fp, HEADER + content, 'utf-8');
        added++;
        console.log('🌹 添加标头:', fp);
      } catch (err) { console.warn('⚠️ 跳过:', fp, err.message); }
    }
  }
}

console.log('🌹🌹🌹 自动添加家族标头');
console.log('用法: node scripts/add-family-header.cjs [目录]');
console.log('示例: node scripts/add-family-header.cjs packages/family-core/src/architecture/');
console.log('');

for (const d of DIRS) walk(d);
console.log(`完成: ${added} 添加, ${skipped} 已有`);
if (added > 0) console.log('🌹 标头已注入，人从众曌众从人！');
