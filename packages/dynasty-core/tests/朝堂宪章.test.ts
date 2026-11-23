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

import { describe, it, expect } from 'vitest';
import {
  朝堂宪章,
  三省,
  六部,
  皇室,
  朝臣,
  全体朝臣,
  FAMILY_DYNASTY_UNION,
  勋章库,
  查找勋章,
  生成朝堂标头,
  生成朝堂徽章,
} from '../src/朝堂宪章';

// ═══ 核心常量 ═══

describe('朝堂宪章 — 核心常量', () => {
  it('名称应为 YYC³ Dynasty', () => {
    expect(朝堂宪章.名称).toBe('YYC³ Dynasty');
  });
  it('中文标语应为八字', () => {
    expect(朝堂宪章.中文标语).toBe('三省以治，六部以行');
  });
  it('开源协议应为 Apache-2.0', () => {
    expect(朝堂宪章.开源协议).toBe('Apache-2.0');
  });
  it('标语应包含 Three Councils', () => {
    expect(朝堂宪章.标语).toContain('Three Councils');
  });
  it('宣言应提及三省六部', () => {
    expect(朝堂宪章.宣言).toContain('三省六部');
  });
});

// ═══ 12 位朝臣 ═══

describe('朝堂宪章 — 12 位朝臣', () => {
  it('三省应有 3 位', () => {
    expect(Object.keys(三省)).toEqual(['zhongshu', 'menxia', 'shangshu']);
  });

  it('六部应有 6 位', () => {
    expect(Object.keys(六部).length).toBe(6);
  });

  it('皇室应有 emperor 和 taizi', () => {
    expect(Object.keys(皇室)).toEqual(['emperor', 'taizi']);
  });

  it('朝臣应为早朝官 1 位', () => {
    expect(Object.keys(朝臣)).toEqual(['zaochao']);
  });

  it('全体朝臣应有 12 位 (3+6+2+1)', () => {
    expect(Object.keys(全体朝臣).length).toBe(12);
  });

  it('全体朝臣每位应有必要的非空字段', () => {
    for (const [id, p] of Object.entries(全体朝臣)) {
      expect(p.id).toBe(id);
      expect(p.头衔).toBeTruthy();
      expect(p.职能).toBeTruthy();
    }
  });

  it('中书省职能应包含草拟', () => {
    expect(三省['zhongshu']!.职能).toContain('草拟');
  });

  it('门下省职能应包含审议', () => {
    expect(三省['menxia']!.职能).toContain('审议');
  });

  it('尚书省职能应包含派发', () => {
    expect(三省['shangshu']!.职能).toContain('派发');
  });
});

// ═══ 勋章系统 ═══

describe('朝堂宪章 — 勋章系统', () => {
  it('勋章库应有 18 枚', () => {
    expect(勋章库.length).toBe(18);
  });

  it('应包含 ri_li_wan_ji 勋章', () => {
    const h = 勋章库.find(h => h.id === 'ri_li_wan_ji');
    expect(h).toBeDefined();
    expect(h!.名称).toBe('日理万机');
  });

  it('查找勋章 存在则返回', () => {
    const h = 查找勋章('ri_li_wan_ji');
    expect(h).toBeDefined();
    expect(h!.名称).toBeTruthy();
  });

  it('查找勋章 不存在返回 undefined', () => {
    expect(查找勋章('not-exist')).toBeUndefined();
  });

  it('所有勋章应有完整字段', () => {
    for (const h of 勋章库) {
      expect(h.id.length).toBeGreaterThan(0);
      expect(h.名称.length).toBeGreaterThan(0);
      expect(h.图标.length).toBeGreaterThan(0);
      expect(h.条件.length).toBeGreaterThan(0);
      expect(h.稀有度).toBeTruthy();
    }
  });
});

// ═══ 标头与徽章 ═══

describe('朝堂宪章 — 标头与徽章', () => {
  it('生成朝堂标头应包含模块名和三省以治', () => {
    const h = 生成朝堂标头('test');
    expect(h).toContain('test');
    expect(h).toContain('三省以治');
  });

  it('生成朝堂徽章有效 id 应返回非空', () => {
    const b = 生成朝堂徽章('zhongshu');
    expect(b.length).toBeGreaterThan(0);
  });

  it('生成朝堂徽章无效 id 应返回字符串', () => {
    expect(typeof 生成朝堂徽章('nope')).toBe('string');
  });
});

// ═══ Family×Dynasty 统一 ═══

describe('朝堂宪章 — Family×Dynasty 统一', () => {
  it('FAMILY_DYNASTY_UNION.family 应有定义', () => {
    expect(FAMILY_DYNASTY_UNION.family).toBeTruthy();
  });

  it('FAMILY_DYNASTY_UNION.dynasty 应有定义', () => {
    expect(FAMILY_DYNASTY_UNION.dynasty).toBeTruthy();
  });

  it('FAMILY_DYNASTY_UNION 应有 motto 和 union', () => {
    expect(typeof FAMILY_DYNASTY_UNION.motto).toBe('string');
    expect(typeof FAMILY_DYNASTY_UNION.union).toBe('string');
  });
});
