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
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

import { describe, it, expect } from 'vitest';
import {
  createEdict,
  createMemorial,
  createReview,
  createDispatch,
  createReport,
  DYNASTY_ROLES,
  DYNASTY_HONORS,
  EDICT_FLOW,
} from '../src/index';
import type { EdictMessage } from '../src/index';

describe('Dynasty Protocol', () => {
  it('creates edict flow messages', () => {
    const edict = createEdict('修缮云枢殿防火墙', 'cli', 'high');
    expect(edict.type).toBe('edict');
    expect(edict.from).toBe('emperor');
    expect(edict.to).toBe('taizi');
    expect(edict.payload.urgency).toBe('high');

    const memorial = createMemorial('zhongshu', edict.message_id, '分三步执行...');
    expect(memorial.type).toBe('memorial');
    expect(memorial.from).toBe('zhongshu');

    const review = createReview('approved', '方案可行', edict.message_id);
    expect(review.type).toBe('review');

    const dispatch = createDispatch(
      [{ id: 't1', assignee: 'bingbu', description: '修复', priority: 'high' }],
      edict.message_id,
    );
    expect(dispatch.type).toBe('dispatch');

    const report = createReport('t1', edict.message_id, 'success', { fixed: true }, 'bingbu');
    expect(report.type).toBe('report');
    expect(report.from).toBe('bingbu');
  });

  it('has 12 dynasty roles', () => {
    const roles = Object.keys(DYNASTY_ROLES);
    expect(roles.length).toBe(12);
    expect(roles).toContain('emperor');
    expect(roles).toContain('zaochao');
  });

  it('has 18 honors', () => {
    expect(DYNASTY_HONORS.length).toBe(18);
    expect(DYNASTY_HONORS[0].id).toBe('tai_zi_shao_shi');
    expect(DYNASTY_HONORS[DYNASTY_HONORS.length - 1].rarity).toBe(6);
  });

  it('edict flow has 6 phases', () => {
    expect(EDICT_FLOW).toEqual([
      'edict', 'memorial', 'review', 'dispatch', 'report', 'reward',
    ]);
  });

  it('shangshu can send to all six ministries', () => {
    const shangshu = DYNASTY_ROLES.shangshu;
    expect(shangshu.canSendTo).toContain('hubu');
    expect(shangshu.canSendTo).toContain('libu');
    expect(shangshu.canSendTo).toContain('bingbu');
    expect(shangshu.canSendTo).toContain('xingbu');
    expect(shangshu.canSendTo).toContain('gongbu');
    expect(shangshu.canSendTo).toContain('libu_hr');
  });
});
