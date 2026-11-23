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

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { FamilyBinding } from '../src/family-bindings/FamilyBinding.js';
import { FamilyHomeBinding } from '../src/family-bindings/FamilyHomeBinding.js';
import { FamilyChatBinding } from '../src/family-bindings/FamilyChatBinding.js';
import { AIAssistantBinding } from '../src/family-bindings/AIAssistantBinding.js';
import { EmotionRippleBinding } from '../src/family-bindings/EmotionRippleBinding.js';
import { AchievementBinding } from '../src/family-bindings/AchievementBinding.js';
import { DynastyDashboardBinding } from '../src/family-bindings/DynastyDashboardBinding.js';
import { I18nBinding } from '../src/family-bindings/I18nBinding.js';
import { AuthBinding } from '../src/family-bindings/AuthBinding.js';
import { FAMILY_PROFILES } from '@yyc3/family-agents';
import type { FamilyMemberId, FamilyEmotionState } from '@yyc3/family-agents';
import type { AgentResponse } from '@yyc3/family-core';
import { EventEmitter } from 'eventemitter3';
import { DynastyOrchestrator } from '@yyc3/dynasty-bridge';
import type { OrchestratorConfig } from '@yyc3/dynasty-bridge';
import { DynastyFamilyBridge } from '@yyc3/dynasty-bridge';

function makeOrchestratorConfig(mode: 'family-only' | 'dynasty-only' | 'family+dynasty'): OrchestratorConfig {
  return {
    mode,
    busConfig: { maxQueueSize: 100, retryPolicy: { maxRetries: 3, backoffFactor: 2 } },
    familyBusConfig: { maxQueueSize: 100, retryPolicy: { maxRetries: 3, backoffFactor: 2 } },
  };
}

function createMockAgent(memberId: FamilyMemberId): any {
  const profile = FAMILY_PROFILES[memberId];
  const emitter = new EventEmitter();
  const emotion: FamilyEmotionState = {
    memberId,
    tone: profile.emotionTone,
    temperature: 0.5,
    engagement: 0,
    lastUpdated: Date.now(),
  };

  return {
    memberId,
    config: { id: `family-${memberId}`, name: profile.name },
    getEmotion: () => ({ ...emotion }),
    updateEmotion: (updates: any) => {
      Object.assign(emotion, updates, { lastUpdated: Date.now() });
      emitter.emit('emotion:updated', { ...emotion });
    },
    getCapabilities: () => [],
    handleFamilyMessage: vi.fn(async (msg: any) => ({
      success: true,
      data: `${profile.name} received: ${msg.payload?.text ?? ''}`,
      executionTime: 10,
      timestamp: Date.now(),
    }) as AgentResponse),
    on: emitter.on.bind(emitter),
    off: emitter.off.bind(emitter),
    emit: emitter.emit.bind(emitter),
    removeAllListeners: emitter.removeAllListeners.bind(emitter),
    _emitter: emitter,
  };
}

describe('Phase 6 — UI Binding', () => {

  describe('FamilyBinding', () => {
    it('should initialize with idle status', () => {
      const binding = new FamilyBinding('qianhang');
      expect(binding.getStatus()).toBe('idle');
      expect(binding.getMemberId()).toBe('qianhang');
    });

    it('should bind to agent and reflect state', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);

      expect(binding.getStatus()).toBe('bound');
      expect(binding.getEmotion().tone).toBe('warm');
      expect(binding.getState().profile.name).toBe('言启·千行');
    });

    it('should emit state:change on bind', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      let fired = false;
      binding.on('state:change', () => { fired = true; });
      binding.bind(agent);
      expect(fired).toBe(true);
    });

    it('should emit bound event', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      let memberId = '';
      binding.on('bound', (e: any) => { memberId = e.memberId; });
      binding.bind(agent);
      expect(memberId).toBe('qianhang');
    });

    it('should unbind and set idle', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      binding.unbind();
      expect(binding.getStatus()).toBe('idle');
    });

    it('should send message through binding', async () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);

      const response = await binding.sendMessage('你好');
      expect(response.success).toBe(true);
      expect(binding.getState().messageCount).toBe(1);
      expect(binding.getState().status).toBe('active');
    });

    it('should return error when sending without binding', async () => {
      const binding = new FamilyBinding('qianhang');
      const response = await binding.sendMessage('你好');
      expect(response.success).toBe(false);
      expect(response.error?.code).toBe('NOT_BOUND');
    });

    it('should track emotion changes', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);

      let emotionChanged = false;
      binding.on('emotion:change', () => { emotionChanged = true; });

      agent.updateEmotion({ temperature: 0.8 });
      expect(emotionChanged).toBe(true);
      expect(binding.getEmotion().temperature).toBe(0.8);
    });

    it('should return unsubscribe from onStateChange', () => {
      const binding = new FamilyBinding('qianhang');
      let count = 0;
      const unsub = binding.onStateChange(() => { count++; });
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      expect(count).toBeGreaterThan(0);
      unsub();
      count = 0;
      binding.unbind();
      expect(count).toBe(0);
    });

    it('should destroy cleanly', () => {
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      binding.destroy();
      expect(binding.getStatus()).toBe('idle');
    });

    it('should work for all 8 family members', () => {
      const members: FamilyMemberId[] = [
        'qianhang', 'thinker', 'prophet', 'bole',
        'tianshu', 'guardian', 'grandmaster', 'grace',
      ];
      for (const id of members) {
        const binding = new FamilyBinding(id);
        expect(binding.getMemberId()).toBe(id);
        expect(binding.getState().profile.icon).toBe(FAMILY_PROFILES[id].icon);
      }
    });
  });

  describe('FamilyHomeBinding', () => {
    it('should initialize with 8 members', () => {
      const home = new FamilyHomeBinding();
      const members = home.getMembers();
      expect(members.length).toBe(8);
    });

    it('should show all members as offline initially', () => {
      const home = new FamilyHomeBinding();
      expect(home.getOnlineMembers().length).toBe(0);
      expect(home.getOfflineMembers().length).toBe(8);
    });

    it('should register binding and update online status', () => {
      const home = new FamilyHomeBinding();
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);

      home.registerBinding(binding);
      expect(home.getOnlineMembers().length).toBe(1);
      expect(home.getOnlineMembers()[0].id).toBe('qianhang');
    });

    it('should emit members:change on register', () => {
      const home = new FamilyHomeBinding();
      let fired = false;
      home.on('members:change', () => { fired = true; });

      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      home.registerBinding(binding);
      expect(fired).toBe(true);
    });

    it('should get specific member', () => {
      const home = new FamilyHomeBinding();
      const qianhang = home.getMember('qianhang');
      expect(qianhang).toBeDefined();
      expect(qianhang!.name).toBe('言启·千行');
      expect(qianhang!.icon).toBe('🧭');
    });

    it('should unregister binding', () => {
      const home = new FamilyHomeBinding();
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      home.registerBinding(binding);

      expect(home.getOnlineMembers().length).toBe(1);
      home.unregisterBinding('qianhang');
      expect(home.getOnlineMembers().length).toBe(0);
    });

    it('should return member card with profile data', () => {
      const home = new FamilyHomeBinding();
      const members = home.getMembers();
      const qianhang = members.find(m => m.id === 'qianhang')!;
      expect(qianhang.color).toBe('#0088cc');
      expect(qianhang.role).toBe('导航员');
      expect(qianhang.motto).toContain('聆听');
    });

    it('should support onMembersChange unsubscribe', () => {
      const home = new FamilyHomeBinding();
      let count = 0;
      const unsub = home.onMembersChange(() => { count++; });
      const binding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      binding.bind(agent);
      home.registerBinding(binding);
      expect(count).toBeGreaterThan(0);
    });
  });

  describe('FamilyChatBinding', () => {
    it('should send and receive messages', async () => {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      const response = await chat.sendMessage('你好千行');
      expect(response.success).toBe(true);
    });

    it('should track chat history', async () => {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      await chat.sendMessage('第一条');
      await chat.sendMessage('第二条');

      const history = chat.getHistory();
      expect(history.length).toBe(4);
      expect(history[0].role).toBe('user');
      expect(history[1].role).toBe('agent');
      expect(history[2].role).toBe('user');
      expect(history[3].role).toBe('agent');
    });

    it('should emit message event for each message', async () => {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      const messages: any[] = [];
      chat.onMessage((msg) => { messages.push(msg); });

      await chat.sendMessage('test');
      expect(messages.length).toBe(2);
      expect(messages[0].role).toBe('user');
      expect(messages[1].role).toBe('agent');
    });

    it('should clear history', async () => {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      await chat.sendMessage('test');
      chat.clearHistory();
      expect(chat.getHistory().length).toBe(0);
    });

    it('should report typing state', async () => {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      expect(chat.isTyping()).toBe(false);
    });

    it('should return correct member id', () => {
      const familyBinding = new FamilyBinding('thinker');
      const chat = new FamilyChatBinding(familyBinding);
      expect(chat.getMemberId()).toBe('thinker');
    });
  });

  describe('AIAssistantBinding', () => {
    function makeAssistant() {
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);
      return new AIAssistantBinding(familyBinding);
    }

    it('should start closed', () => {
      const assistant = makeAssistant();
      expect(assistant.getState()).toBe('closed');
      expect(assistant.isOpen()).toBe(false);
    });

    it('should open to expanded state', () => {
      const assistant = makeAssistant();
      assistant.open();
      expect(assistant.getState()).toBe('expanded');
      expect(assistant.isOpen()).toBe(true);
    });

    it('should minimize', () => {
      const assistant = makeAssistant();
      assistant.open();
      assistant.minimize();
      expect(assistant.getState()).toBe('minimized');
    });

    it('should expand from minimized', () => {
      const assistant = makeAssistant();
      assistant.open();
      assistant.minimize();
      assistant.expand();
      expect(assistant.getState()).toBe('expanded');
    });

    it('should toggle fullscreen', () => {
      const assistant = makeAssistant();
      assistant.open();
      assistant.toggleFullscreen();
      expect(assistant.getState()).toBe('fullscreen');
      assistant.toggleFullscreen();
      expect(assistant.getState()).toBe('expanded');
    });

    it('should close and clear session', () => {
      const assistant = makeAssistant();
      assistant.open();
      expect(assistant.getSession()).not.toBeNull();
      assistant.close();
      expect(assistant.getState()).toBe('closed');
      expect(assistant.getSession()).toBeNull();
    });

    it('should emit state:change', () => {
      const assistant = makeAssistant();
      const states: string[] = [];
      assistant.onStateChange((s) => { states.push(s); });
      assistant.open();
      assistant.minimize();
      assistant.close();
      expect(states.length).toBe(3);
    });

    it('should set position', () => {
      const assistant = makeAssistant();
      assistant.setPosition(100, 200);
      expect(assistant.getPosition()).toEqual({ x: 100, y: 200 });
    });

    it('should send message through chat binding', async () => {
      const assistant = makeAssistant();
      assistant.open();
      const response = await assistant.sendMessage('你好');
      expect(response).not.toBeNull();
      expect(response!.success).toBe(true);
    });

    it('should not send when closed', async () => {
      const assistant = makeAssistant();
      const result = await assistant.sendMessage('test');
      expect(result).toBeNull();
    });

    it('should track session message count', async () => {
      const assistant = makeAssistant();
      assistant.open();
      await assistant.sendMessage('msg1');
      await assistant.sendMessage('msg2');
      expect(assistant.getSession()?.messageCount).toBe(2);
    });
  });

  describe('EmotionRippleBinding', () => {
    it('should create ripple from emotion', () => {
      const ripple = new EmotionRippleBinding();
      const emotion: FamilyEmotionState = {
        memberId: 'qianhang',
        tone: 'warm',
        temperature: 0.6,
        engagement: 5,
        lastUpdated: Date.now(),
      };
      const state = ripple.updateFromEmotion(emotion);
      expect(state.memberId).toBe('qianhang');
      expect(state.intensity).toBeGreaterThan(0);
    });

    it('should calculate intensity from temperature and engagement', () => {
      const ripple = new EmotionRippleBinding();
      const lowEmotion: FamilyEmotionState = {
        memberId: 'thinker',
        tone: 'scholarly',
        temperature: 0.1,
        engagement: 0,
        lastUpdated: Date.now(),
      };
      const lowState = ripple.updateFromEmotion(lowEmotion);
      expect(lowState.phase).toBe('idle');

      const highEmotion: FamilyEmotionState = {
        memberId: 'grace',
        tone: 'creative',
        temperature: 0.9,
        engagement: 25,
        lastUpdated: Date.now(),
      };
      const highState = ripple.updateFromEmotion(highEmotion);
      expect(highState.phase).toBe('surge');
    });

    it('should determine phase from intensity', () => {
      const ripple = new EmotionRippleBinding();

      const pulseEmotion: FamilyEmotionState = {
        memberId: 'prophet',
        tone: 'calm',
        temperature: 0.4,
        engagement: 2,
        lastUpdated: Date.now(),
      };
      const pulseState = ripple.updateFromEmotion(pulseEmotion);
      expect(pulseState.phase).toBe('pulse');

      const waveEmotion: FamilyEmotionState = {
        memberId: 'bole',
        tone: 'inspiring',
        temperature: 0.7,
        engagement: 10,
        lastUpdated: Date.now(),
      };
      const waveState = ripple.updateFromEmotion(waveEmotion);
      expect(waveState.phase).toBe('wave');
    });

    it('should emit ripple:update', () => {
      const ripple = new EmotionRippleBinding();
      let updated = false;
      ripple.onRippleUpdate(() => { updated = true; });

      ripple.updateFromEmotion({
        memberId: 'guardian',
        tone: 'stern',
        temperature: 0.5,
        engagement: 0,
        lastUpdated: Date.now(),
      });
      expect(updated).toBe(true);
    });

    it('should get all ripples', () => {
      const ripple = new EmotionRippleBinding();
      ripple.updateFromEmotion({ memberId: 'qianhang', tone: 'warm', temperature: 0.5, engagement: 0, lastUpdated: Date.now() });
      ripple.updateFromEmotion({ memberId: 'thinker', tone: 'scholarly', temperature: 0.5, engagement: 0, lastUpdated: Date.now() });
      expect(ripple.getAllRipples().length).toBe(2);
    });

    it('should remove ripple', () => {
      const ripple = new EmotionRippleBinding();
      ripple.updateFromEmotion({ memberId: 'qianhang', tone: 'warm', temperature: 0.5, engagement: 0, lastUpdated: Date.now() });
      ripple.removeRipple('qianhang');
      expect(ripple.getAllRipples().length).toBe(0);
    });
  });

  describe('AchievementBinding', () => {
    it('should unlock achievement', () => {
      const achievement = new AchievementBinding();
      const a = achievement.unlockAchievement('qianhang', 'oath', 'First Oath', 'Made first oath');
      expect(a.id).toContain('achievement');
      expect(a.memberId).toBe('qianhang');
      expect(a.rarity).toBe('common');
    });

    it('should trigger oath with epic rarity', () => {
      const achievement = new AchievementBinding();
      const a = achievement.triggerOath('qianhang', '我立誓...');
      expect(a.type).toBe('oath');
      expect(a.rarity).toBe('epic');
    });

    it('should trigger vow with legendary rarity', () => {
      const achievement = new AchievementBinding();
      const a = achievement.triggerVow('tianshu', '我宣言...');
      expect(a.type).toBe('vow');
      expect(a.rarity).toBe('legendary');
    });

    it('should emit achievement:unlocked', () => {
      const achievement = new AchievementBinding();
      let unlocked = false;
      achievement.onAchievementUnlocked(() => { unlocked = true; });
      achievement.unlockAchievement('grace', 'skill_mastery', 'Master', 'Mastery');
      expect(unlocked).toBe(true);
    });

    it('should get achievements by member', () => {
      const achievement = new AchievementBinding();
      achievement.unlockAchievement('qianhang', 'oath', 'O1', 'desc');
      achievement.unlockAchievement('qianhang', 'milestone', 'M1', 'desc');
      achievement.unlockAchievement('thinker', 'oath', 'O2', 'desc');

      expect(achievement.getAchievementsByMember('qianhang').length).toBe(2);
      expect(achievement.getAchievementsByMember('thinker').length).toBe(1);
    });

    it('should track progress', () => {
      const achievement = new AchievementBinding();
      const a = achievement.unlockAchievement('qianhang', 'milestone', 'M1', 'desc');
      achievement.setProgress(a.id, 5, 10);
      const p = achievement.getProgress(a.id);
      expect(p).toBeDefined();
      expect(p!.percentage).toBe(50);
    });

    it('should list all achievements', () => {
      const achievement = new AchievementBinding();
      achievement.unlockAchievement('qianhang', 'oath', 'O1', 'desc');
      achievement.unlockAchievement('thinker', 'milestone', 'M1', 'desc');
      expect(achievement.getAchievements().length).toBe(2);
    });
  });

  describe('DynastyDashboardBinding', () => {
    it('should initialize with empty state', () => {
      const dash = new DynastyDashboardBinding();
      const state = dash.getState();
      expect(state.mode).toBe('family-only');
      expect(state.orchestratorStats).toBeNull();
      expect(state.isBridgeActive).toBe(false);
    });

    it('should connect to orchestrator', () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      dash.connect(orch);

      const state = dash.getState();
      expect(state.mode).toBe('family+dynasty');
      expect(state.orchestratorStats).not.toBeNull();
    });

    it('should connect with bridge', () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      const bridge = new DynastyFamilyBridge('family+dynasty');
      dash.connect(orch, bridge);

      const state = dash.getState();
      expect(state.bridgeStats).not.toBeNull();
      expect(state.mappings.length).toBe(8);
    });

    it('should emit connected event', () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      let connected = false;
      dash.on('connected', () => { connected = true; });
      dash.connect(orch);
      expect(connected).toBe(true);
    });

    it('should emit state:change on connect', () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('dynasty-only'));
      let stateChanged = false;
      dash.onStateChange(() => { stateChanged = true; });
      dash.connect(orch);
      expect(stateChanged).toBe(true);
    });

    it('should disconnect and reset', () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      dash.connect(orch);
      dash.disconnect();

      const state = dash.getState();
      expect(state.orchestratorStats).toBeNull();
      expect(state.bridgeStats).toBeNull();
    });

    it('should report correct officials online by mode', () => {
      const dash1 = new DynastyDashboardBinding();
      const orch1 = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      dash1.connect(orch1);
      expect(dash1.getState().officialsOnline).toBe(0);

      const dash2 = new DynastyDashboardBinding();
      const orch2 = new DynastyOrchestrator(makeOrchestratorConfig('dynasty-only'));
      dash2.connect(orch2);
      expect(dash2.getState().officialsOnline).toBe(6);

      const dash3 = new DynastyDashboardBinding();
      const orch3 = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      dash3.connect(orch3);
      expect(dash3.getState().officialsOnline).toBe(8);
    });

    it('should track recent tasks', async () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      dash.connect(orch);

      await orch.submitEdict({
        id: 'edict-1',
        type: 'decree',
        from: 'emperor' as any,
        to: 'shangshu' as any,
        timestamp: Date.now(),
        payload: { content: 'test' },
        urgency: 'normal' as any,
        status: 'issued' as any,
      });

      const stats = orch.getStats();
      expect(stats.totalTasks).toBe(1);

      const receipts = orch.getReceiptsByStatus('completed');
      expect(receipts.length).toBe(1);
    });
  });

  describe('I18nBinding', () => {
    it('should translate keys in zh-CN', () => {
      const i18n = new I18nBinding('zh-CN');
      expect(i18n.t('family.home.title')).toBe('YYC³ AI 家族');
      expect(i18n.t('family.status.online')).toBe('在线');
    });

    it('should translate keys in en-US', () => {
      const i18n = new I18nBinding('en-US');
      expect(i18n.t('family.home.title')).toBe('YYC³ AI Family');
      expect(i18n.t('family.status.online')).toBe('Online');
    });

    it('should support 10 locales', () => {
      const i18n = new I18nBinding();
      expect(i18n.getSupportedLocales().length).toBe(10);
    });

    it('should switch locale', () => {
      const i18n = new I18nBinding('zh-CN');
      expect(i18n.t('family.status.online')).toBe('在线');

      i18n.setLocale('en-US');
      expect(i18n.t('family.status.online')).toBe('Online');
      expect(i18n.getLocale()).toBe('en-US');
    });

    it('should emit locale:change', () => {
      const i18n = new I18nBinding('zh-CN');
      let changed = false;
      i18n.onLocaleChange(() => { changed = true; });
      i18n.setLocale('ja-JP');
      expect(changed).toBe(true);
    });

    it('should fallback to key when missing', () => {
      const i18n = new I18nBinding('zh-CN');
      expect(i18n.t('nonexistent.key')).toBe('nonexistent.key');
    });

    it('should support interpolation', () => {
      const i18n = new I18nBinding('en-US');
      i18n.addTranslations('en-US', { 'test.hello': 'Hello, {name}!' });
      expect(i18n.t('test.hello', { name: 'World' })).toBe('Hello, World!');
    });

    it('should translate emotion labels', () => {
      const i18n = new I18nBinding('zh-CN');
      expect(i18n.t('emotion.warm')).toBe('温暖');
      expect(i18n.t('emotion.creative')).toBe('创意');

      i18n.setLocale('en-US');
      expect(i18n.t('emotion.warm')).toBe('Warm');
    });
  });

  describe('AuthBinding', () => {
    it('should start unauthenticated', () => {
      const auth = new AuthBinding();
      expect(auth.getState()).toBe('unauthenticated');
      expect(auth.isAuthenticated()).toBe(false);
    });

    it('should login', async () => {
      const auth = new AuthBinding();
      const session = await auth.login('test@yyc3.ai', 'password');
      expect(auth.getState()).toBe('authenticated');
      expect(auth.isAuthenticated()).toBe(true);
      expect(session.user.email).toBe('test@yyc3.ai');
    });

    it('should enter ghost mode', () => {
      const auth = new AuthBinding();
      const session = auth.enterGhostMode();
      expect(auth.getState()).toBe('ghost');
      expect(auth.isGhostMode()).toBe(true);
      expect(auth.isAuthenticated()).toBe(true);
      expect(session.user.displayName).toBe('访客');
    });

    it('should logout', async () => {
      const auth = new AuthBinding();
      await auth.login('test@yyc3.ai', 'password');
      auth.logout();
      expect(auth.getState()).toBe('unauthenticated');
      expect(auth.isAuthenticated()).toBe(false);
    });

    it('should emit state:change', async () => {
      const auth = new AuthBinding();
      const states: string[] = [];
      auth.onStateChange((s) => { states.push(s); });
      await auth.login('test@yyc3.ai', 'password');
      expect(states).toContain('authenticating');
      expect(states).toContain('authenticated');
    });

    it('should get user after login', async () => {
      const auth = new AuthBinding();
      await auth.login('test@yyc3.ai', 'password');
      const user = auth.getUser();
      expect(user).not.toBeNull();
      expect(user!.email).toBe('test@yyc3.ai');
    });
  });

  describe('Integration: FamilyHome + Chat Flow', () => {
    it('should bind agent → register to home → open chat → send message', async () => {
      const home = new FamilyHomeBinding();
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      home.registerBinding(familyBinding);
      expect(home.getOnlineMembers().length).toBe(1);

      const chat = new FamilyChatBinding(familyBinding);
      const response = await chat.sendMessage('你好千行');
      expect(response.success).toBe(true);

      const history = chat.getHistory();
      expect(history.length).toBe(2);
      expect(history[0].role).toBe('user');
      expect(history[0].text).toBe('你好千行');
      expect(history[1].role).toBe('agent');
    });

    it('should support multi-member binding', async () => {
      const home = new FamilyHomeBinding();

      for (const id of ['qianhang', 'thinker', 'grace'] as FamilyMemberId[]) {
        const binding = new FamilyBinding(id);
        const agent = createMockAgent(id);
        binding.bind(agent);
        home.registerBinding(binding);
      }

      expect(home.getOnlineMembers().length).toBe(3);
      expect(home.getOfflineMembers().length).toBe(5);
    });

    it('should reflect emotion ripple from chat interaction', async () => {
      const ripple = new EmotionRippleBinding();
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const ripples: any[] = [];
      ripple.onRipplesChange((r) => ripples.push(r));

      const emotion = familyBinding.getEmotion();
      ripple.updateFromEmotion(emotion, '#0088cc');

      expect(ripple.getRipple('qianhang')).toBeDefined();
      expect(ripple.getAllRipples().length).toBe(1);
    });

    it('should track achievements alongside chat', async () => {
      const achievements = new AchievementBinding();
      const familyBinding = new FamilyBinding('qianhang');
      const agent = createMockAgent('qianhang');
      familyBinding.bind(agent);

      const chat = new FamilyChatBinding(familyBinding);
      await chat.sendMessage('第一条');

      achievements.unlockAchievement('qianhang', 'milestone', '初次对话', '与千行第一次对话');

      const list = achievements.getAchievements();
      expect(list.length).toBe(1);
      expect(list[0].memberId).toBe('qianhang');
    });
  });

  describe('Integration: Dynasty Dashboard', () => {
    it('should show full dashboard state with bridge', async () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family+dynasty'));
      const bridge = new DynastyFamilyBridge('family+dynasty');

      dash.connect(orch, bridge);

      await orch.submitEdict({
        id: 'edict-1',
        type: 'decree',
        from: 'emperor' as any,
        to: 'shangshu' as any,
        timestamp: Date.now(),
        payload: { content: '朝会开始' },
        urgency: 'normal' as any,
        status: 'issued' as any,
      });

      const state = dash.getState();
      expect(state.mode).toBe('family+dynasty');
      expect(state.isBridgeActive).toBe(true);
      expect(state.officialsOnline).toBe(8);
      expect(state.mappings.length).toBe(8);
      expect(state.bridgeStats?.mappings).toBe(8);
    });

    it('should update on mode switch', async () => {
      const dash = new DynastyDashboardBinding();
      const orch = new DynastyOrchestrator(makeOrchestratorConfig('family-only'));
      dash.connect(orch);

      expect(dash.getState().officialsOnline).toBe(0);

      await orch.switchMode('family+dynasty');

      const state = dash.getState();
      expect(state.mode).toBe('family+dynasty');
      expect(state.officialsOnline).toBe(8);
    });
  });
});
