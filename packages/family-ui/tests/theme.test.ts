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

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ThemeManager } from '../src/theme/ThemeManager.js';
import { LIGHT_THEME, DARK_THEME, DYNASTY_THEME, BUILT_IN_THEMES } from '../src/theme/ThemeConfig.js';
import { themeToCSSVariables, themeToStyleSheet } from '../src/theme/CSSVariables.js';
import type { ThemeConfig } from '../src/theme/ThemeConfig.js';

class MockStorage {
  private store: Map<string, string> = new Map();
  length = 0;
  getItem(key: string): string | null { return this.store.get(key) ?? null; }
  setItem(key: string, value: string): void { this.store.set(key, value); this.length = this.store.size; }
  removeItem(key: string): void { this.store.delete(key); this.length = this.store.size; }
  key(index: number): string | null { const k = Array.from(this.store.keys()); return k[index] ?? null; }
  clear(): void { this.store.clear(); this.length = 0; }
}

describe('ThemeManager', () => {
  let manager: ThemeManager;
  let mockLS: MockStorage;

  beforeEach(() => {
    mockLS = new MockStorage();
    (globalThis as any).localStorage = mockLS;
    manager = new ThemeManager('light');
  });

  afterEach(() => {
    manager.destroy();
    delete (globalThis as any).localStorage;
  });

  it('should default to light theme', () => {
    const theme = manager.getTheme();
    expect(theme.id).toBe('light');
    expect(theme.name).toBe('YYC³ 日光');
  });

  it('should switch to dark theme', () => {
    manager.setTheme('dark');
    expect(manager.getTheme().id).toBe('dark');
    expect(manager.getTheme().colors.background).toBe('#0f172a');
  });

  it('should switch to dynasty theme', () => {
    manager.setTheme('dynasty');
    expect(manager.getTheme().id).toBe('dynasty');
    expect(manager.getTheme().colors.primary).toBe('#ffd700');
  });

  it('should emit theme:change on setTheme', () => {
    const changes: ThemeConfig[] = [];
    manager.onThemeChange((t) => changes.push(t));
    manager.setTheme('dark');
    expect(changes).toHaveLength(1);
    expect(changes[0].id).toBe('dark');
  });

  it('should list built-in themes', () => {
    const builtIn = manager.getBuiltInThemes();
    expect(builtIn).toHaveLength(3);
    expect(builtIn.map(t => t.id).sort()).toEqual(['dark', 'dynasty', 'light']);
  });

  it('should list all themes including custom', () => {
    const custom: ThemeConfig = {
      ...LIGHT_THEME,
      id: 'custom-test',
      name: 'Test Custom',
    };
    manager.setCustomTheme(custom);
    const all = manager.getAllThemes();
    expect(all.length).toBeGreaterThanOrEqual(4);
  });

  it('should add and retrieve custom themes', () => {
    const custom: ThemeConfig = {
      ...LIGHT_THEME,
      id: 'my-custom',
      name: 'My Custom Theme',
      colors: { ...LIGHT_THEME.colors, primary: '#ff0000' },
    };
    manager.setCustomTheme(custom);
    const found = manager.getCustomThemes().find(t => t.id === 'my-custom');
    expect(found).toBeTruthy();
    expect(found!.name).toBe('My Custom Theme');
  });

  it('should delete custom themes', () => {
    const custom: ThemeConfig = { ...LIGHT_THEME, id: 'to-delete', name: 'Delete Me' };
    manager.setCustomTheme(custom);
    expect(manager.deleteCustomTheme('to-delete')).toBe(true);
    expect(manager.deleteCustomTheme('nonexistent')).toBe(false);
  });

  it('should update member colors', () => {
    manager.updateMemberColor('qianhang', '#00ff00');
    const theme = manager.getTheme();
    expect(theme.memberColors.qianhang).toBe('#00ff00');
  });

  it('should export and import themes', () => {
    manager.setTheme('dark');
    const exported = manager.exportTheme();
    const parsed = JSON.parse(exported);
    expect(parsed.id).toBe('dark');
    expect(parsed.colors).toBeTruthy();
  });

  it('should import a theme from JSON', () => {
    const json = JSON.stringify({
      ...LIGHT_THEME,
      id: 'imported',
      name: 'Imported Theme',
    });
    const result = manager.importTheme(json);
    expect(result.id).toContain('imported');
  });

  it('should reject invalid theme imports', () => {
    expect(() => manager.importTheme('{"invalid": true}')).toThrow('Invalid theme format');
  });

  it('should reset to default theme', () => {
    manager.setTheme('dark');
    manager.resetToDefault();
    expect(manager.getTheme().id).toBe('light');
  });

  it('should persist theme selection', () => {
    manager.setTheme('dark');
    const saved = mockLS.getItem('yyc3-theme-current');
    expect(saved).toBe('dark');
  });

  it('should load saved theme on construction', () => {
    mockLS.setItem('yyc3-theme-current', 'dynasty');
    const manager2 = new ThemeManager();
    expect(manager2.getTheme().id).toBe('dynasty');
    manager2.destroy();
  });
});

describe('CSSVariables', () => {
  it('should generate CSS variables from theme', () => {
    const freshLight: ThemeConfig = {
      ...LIGHT_THEME,
      memberColors: { ...LIGHT_THEME.memberColors, qianhang: '#ff6b35' },
    };
    const vars = themeToCSSVariables(freshLight);
    expect(vars['--yyc3-color-primary']).toBe('#6366f1');
    expect(vars['--yyc3-color-background']).toBe('#ffffff');
    expect(vars['--yyc3-spacing-md']).toBe('16px');
    expect(vars['--yyc3-radius-md']).toBe('8px');
    expect(vars['--yyc3-member-qianhang']).toBe('#ff6b35');
  });

  it('should generate a CSS stylesheet string', () => {
    const css = themeToStyleSheet(DARK_THEME);
    expect(css).toContain(':root {');
    expect(css).toContain('--yyc3-color-primary');
    expect(css).toContain('--yyc3-color-background');
  });

  it('should include all member colors', () => {
    const vars = themeToCSSVariables(LIGHT_THEME);
    for (const id of ['qianhang', 'thinker', 'prophet', 'bole', 'tianshu', 'guardian', 'grandmaster', 'grace']) {
      expect(vars[`--yyc3-member-${id}`]).toBeTruthy();
    }
  });

  it('should handle all theme sections', () => {
    const vars = themeToCSSVariables(DYNASTY_THEME);
    expect(Object.keys(vars).filter(k => k.startsWith('--yyc3-color-')).length).toBe(12);
    expect(Object.keys(vars).filter(k => k.startsWith('--yyc3-spacing-')).length).toBe(6);
    expect(Object.keys(vars).filter(k => k.startsWith('--yyc3-radius-')).length).toBe(5);
    expect(Object.keys(vars).filter(k => k.startsWith('--yyc3-typo-')).length).toBeGreaterThan(0);
  });
});

describe('ThemeConfig', () => {
  it('should have all 3 built-in themes', () => {
    expect(Object.keys(BUILT_IN_THEMES)).toHaveLength(3);
    expect(BUILT_IN_THEMES.light).toBe(LIGHT_THEME);
    expect(BUILT_IN_THEMES.dark).toBe(DARK_THEME);
    expect(BUILT_IN_THEMES.dynasty).toBe(DYNASTY_THEME);
  });

  it('should have all 8 member colors in each theme', () => {
    const memberIds = ['qianhang', 'thinker', 'prophet', 'bole', 'tianshu', 'guardian', 'grandmaster', 'grace'];
    for (const theme of [LIGHT_THEME, DARK_THEME, DYNASTY_THEME]) {
      for (const id of memberIds) {
        expect(theme.memberColors[id]).toBeTruthy();
        expect(theme.memberColors[id]).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
  });

  it('should have consistent structure across themes', () => {
    const lightKeys = Object.keys(LIGHT_THEME.colors);
    const darkKeys = Object.keys(DARK_THEME.colors);
    const dynastyKeys = Object.keys(DYNASTY_THEME.colors);
    expect(lightKeys).toEqual(darkKeys);
    expect(lightKeys).toEqual(dynastyKeys);
  });
});
