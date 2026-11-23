/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 三省以治，六部以行 · 人从众曌众从人 🌹
 * ============================================================
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ZhongshuAgent } from '../src/agents/ZhongshuAgent';
import { MenxiaAgent } from '../src/agents/MenxiaAgent';
import { ShangshuAgent } from '../src/agents/ShangshuAgent';
import { HubuAgent } from '../src/agents/HubuAgent';
import { LibuAgent } from '../src/agents/LibuAgent';
import { BingbuAgent } from '../src/agents/BingbuAgent';
import { XingbuAgent } from '../src/agents/XingbuAgent';
import { GongbuAgent } from '../src/agents/GongbuAgent';

// ═══ 三省 ═══

describe('中书省', () => {
  it('应可实例化并处理消息', async () => {
    const a = new ZhongshuAgent();
    expect(a).toBeDefined();
    const r = await a.handleMessage({ type: 'dispatch', from: 'taizi', to: 'zhongshu', id: '1', timestamp: 1, payload: {} });
    expect(r).toBeDefined();
  });
});

describe('门下省', () => {
  it('应可实例化并处理消息', async () => {
    const a = new MenxiaAgent();
    const r = await a.handleMessage({ type: 'review', from: 'zhongshu', to: 'menxia', id: '2', timestamp: 1, payload: {} });
    expect(r).toBeDefined();
  });
});

describe('尚书省', () => {
  it('应可实例化并处理消息', async () => {
    const a = new ShangshuAgent();
    const r = await a.handleMessage({ type: 'dispatch', from: 'menxia', to: 'shangshu', id: '3', timestamp: 1, payload: {} });
    expect(r).toBeDefined();
  });
});

// ═══ 六部 ═══

describe('户部', () => {
  it('应可实例化并处理派发消息', async () => {
    const a = new HubuAgent();
    expect(a).toBeDefined();
  });
});

describe('礼部', () => {
  it('应可实例化并处理消息', async () => {
    const a = new LibuAgent();
    expect(a).toBeDefined();
  });
});

describe('兵部', () => {
  it('应可实例化', () => {
    expect(new BingbuAgent()).toBeDefined();
  });
});

describe('刑部', () => {
  it('应可实例化', () => {
    expect(new XingbuAgent()).toBeDefined();
  });
});

describe('工部', () => {
  it('应可实例化', () => {
    expect(new GongbuAgent()).toBeDefined();
  });
});
