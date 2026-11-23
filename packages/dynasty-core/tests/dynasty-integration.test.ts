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
  EmperorAgent,
  TaiziAgent,
  ZhongshuAgent,
  MenxiaAgent,
  ShangshuAgent,
  HubuAgent,
  LibuAgent,
  BingbuAgent,
  XingbuAgent,
  GongbuAgent,
  LibuHRAgent,
  ZaochaoAgent,
  DynastyMessageBus,
  HonorsSystem,
  HonorsRegistry,
  createEdictMessage,
  DYNASTY_ROLES,
  DYNASTY_HONORS,
} from '../src/index';
import type { EdictMessage, DispatchTask, ReportContent } from '../src/index';

describe('Dynasty Agent Instantiation', () => {
  it('creates all 12 dynasty agents', () => {
    const emperor = new EmperorAgent();
    const taizi = new TaiziAgent();
    const zhongshu = new ZhongshuAgent();
    const menxia = new MenxiaAgent();
    const shangshu = new ShangshuAgent();
    const hubu = new HubuAgent();
    const libu = new LibuAgent();
    const bingbu = new BingbuAgent();
    const xingbu = new XingbuAgent();
    const gongbu = new GongbuAgent();
    const libuhr = new LibuHRAgent();
    const zaochao = new ZaochaoAgent();

    expect(emperor.dynastyId).toBe('emperor');
    expect(taizi.dynastyId).toBe('taizi');
    expect(zhongshu.dynastyId).toBe('zhongshu');
    expect(menxia.dynastyId).toBe('menxia');
    expect(shangshu.dynastyId).toBe('shangshu');
    expect(hubu.dynastyId).toBe('hubu');
    expect(libu.dynastyId).toBe('libu');
    expect(bingbu.dynastyId).toBe('bingbu');
    expect(xingbu.dynastyId).toBe('xingbu');
    expect(gongbu.dynastyId).toBe('gongbu');
    expect(libuhr.dynastyId).toBe('libu_hr');
    expect(zaochao.dynastyId).toBe('zaochao');
  });

  it('all agents have 3 capabilities', () => {
    const agents = [
      new EmperorAgent(), new TaiziAgent(), new ZhongshuAgent(),
      new MenxiaAgent(), new ShangshuAgent(), new HubuAgent(),
      new LibuAgent(), new BingbuAgent(), new XingbuAgent(),
      new GongbuAgent(), new LibuHRAgent(), new ZaochaoAgent(),
    ];
    for (const agent of agents) {
      expect(agent.getCapabilities().length).toBe(3);
    }
  });

  it('agents respect canSendTo / canReceiveFrom', () => {
    const emperor = new EmperorAgent();
    expect(emperor.canSendTo('taizi')).toBe(true);
    expect(emperor.canSendTo('zhongshu')).toBe(false);
    expect(emperor.canReceiveFrom('taizi')).toBe(true);
    expect(emperor.canReceiveFrom('shangshu')).toBe(true);

    const shangshu = new ShangshuAgent();
    expect(shangshu.canSendTo('hubu')).toBe(true);
    expect(shangshu.canSendTo('libu')).toBe(true);
    expect(shangshu.canSendTo('bingbu')).toBe(true);
    expect(shangshu.canSendTo('emperor')).toBe(true);
    expect(shangshu.canReceiveFrom('menxia')).toBe(true);

    const bingbu = new BingbuAgent();
    expect(bingbu.canSendTo('shangshu')).toBe(true);
    expect(bingbu.canSendTo('emperor')).toBe(false);
  });
});

describe('EmperorAgent', () => {
  it('issues edict and produces correct message', () => {
    const emperor = new EmperorAgent();
    const { message, result } = emperor.issueEdict('修缮防火墙', 'cli', 'high');
    expect(result.status).toBe('issued');
    expect(result.original_text).toBe('修缮防火墙');
    expect(message.type).toBe('edict');
    expect(message.from).toBe('emperor');
    expect(message.to).toBe('taizi');
    expect(message.payload.urgency).toBe('high');
  });

  it('handles edict via handleEdict', async () => {
    const emperor = new EmperorAgent();
    const inputMsg = createEdictMessage('emperor', 'emperor', 'edict', {
      content: { text: '优化数据库查询性能' },
      urgency: 'medium',
    });
    const result = await emperor.handleEdict(inputMsg);
    expect('type' in result).toBe(true);
    if (!Array.isArray(result)) {
      expect(result.to).toBe('taizi');
    }
  });
});

describe('TaiziAgent', () => {
  it('classifies task messages as edicts', () => {
    const taizi = new TaiziAgent();
    const classification = taizi.classifyMessage('修复登录页面的bug');
    expect(classification.is_edict).toBe(true);
    expect(classification.category).toBe('task');
  });

  it('classifies chat messages as non-edicts', () => {
    const taizi = new TaiziAgent();
    const classification = taizi.classifyMessage('你好，辛苦了');
    expect(classification.is_edict).toBe(false);
    expect(classification.category).toBe('chat');
  });

  it('detects urgency from keywords', () => {
    const taizi = new TaiziAgent();
    const urgent = taizi.classifyMessage('紧急！立刻修复崩溃问题');
    expect(urgent.urgency).toBe('urgent');
  });

  it('forwards edict to zhongshu after classification', async () => {
    const taizi = new TaiziAgent();
    const msg = createEdictMessage('emperor', 'taizi', 'edict', {
      content: { text: '开发新的API接口' },
      urgency: 'medium',
    });
    const result = await taizi.handleEdict(msg);
    expect(Array.isArray(result)).toBe(false);
    const forwarded = result as EdictMessage;
    expect(forwarded.to).toBe('zhongshu');
  });
});

describe('ZhongshuAgent', () => {
  it('decomposes tasks into subtasks', () => {
    const zhongshu = new ZhongshuAgent();
    const plan = zhongshu.draftPlan('edict-1', '修复安全漏洞并更新文档', ['安全', '漏洞', '文档']);
    expect(plan.subtasks.length).toBeGreaterThan(0);
    expect(plan.risk_assessment).toBeTruthy();
  });

  it('assigns relevant ministries based on keywords', () => {
    const zhongshu = new ZhongshuAgent();
    const plan = zhongshu.draftPlan('edict-2', '部署新功能到生产环境', ['部署', '代码', '安全']);
    const assignees = plan.subtasks.map(s => s.assigned_to);
    expect(assignees).toContain('gongbu');
  });

  it('produces memorial to menxia', async () => {
    const zhongshu = new ZhongshuAgent();
    const msg = createEdictMessage('taizi', 'zhongshu', 'edict', {
      edict_id: 'test-edict',
      content: { text: '开发新功能', description: '开发新功能', keywords: ['开发', '代码'] },
    });
    const result = await zhongshu.handleEdict(msg);
    const memorial = result as EdictMessage;
    expect(memorial.type).toBe('memorial');
    expect(memorial.to).toBe('menxia');
  });
});

describe('MenxiaAgent', () => {
  it('approves clean plans', () => {
    const menxia = new MenxiaAgent();
    const result = menxia.reviewMemorial('edict-1', '执行标准开发任务', [{ description: '编写功能代码' }]);
    expect(result.verdict).toBe('approved');
  });

  it('rejects plans with dangerous operations', () => {
    const menxia = new MenxiaAgent();
    const result = menxia.reviewMemorial('edict-2', '删除数据库中的所有数据', []);
    expect(result.verdict).toBe('rejected');
    expect(result.issues.length).toBeGreaterThan(0);
  });

  it('requests revision for medium-risk plans', () => {
    const menxia = new MenxiaAgent();
    const result = menxia.reviewMemorial('edict-3', '配置生产环境部署，需要硬编码密钥', []);
    expect(['rejected', 'revision_requested']).toContain(result.verdict);
  });

  it('routes approved to shangshu, rejected to zhongshu', async () => {
    const menxia = new MenxiaAgent();
    const memorialMsg = createEdictMessage('zhongshu', 'menxia', 'memorial', {
      edict_id: 'test-edict',
      content: { edict_id: 'test-edict', plan: '正常开发任务', subtasks: [{ id: 't1', description: '写代码', assigned_to: 'bingbu', priority: 'medium' as const }] },
    });
    const result = await menxia.handleEdict(memorialMsg);
    const review = result as EdictMessage;
    expect(review.to).toBe('shangshu');
    expect(review.type).toBe('review');
  });
});

describe('ShangshuAgent', () => {
  it('dispatches tasks to ministries', () => {
    const shangshu = new ShangshuAgent();
    const subtasks: DispatchTask[] = [
      { id: 't1', assignee: 'bingbu', description: '修复bug', priority: 'high' },
      { id: 't2', assignee: 'gongbu', description: '部署', priority: 'medium' },
      { id: 't3', assignee: 'bingbu', description: '写测试', priority: 'low' },
    ];
    const dispatches = shangshu.createDispatchMessages('edict-1', subtasks);
    expect(dispatches.length).toBe(2);
    expect(dispatches.some(d => d.to === 'bingbu')).toBe(true);
    expect(dispatches.some(d => d.to === 'gongbu')).toBe(true);
  });

  it('aggregates reports and sends to emperor when all received', async () => {
    const shangshu = new ShangshuAgent();
    const subtasks: DispatchTask[] = [
      { id: 't1', assignee: 'bingbu', description: 'fix', priority: 'high' },
      { id: 't2', assignee: 'gongbu', description: 'deploy', priority: 'medium' },
    ];
    shangshu.createDispatchMessages('edict-agg', subtasks);

    const report1 = createEdictMessage('bingbu', 'shangshu', 'report', {
      edict_id: 'edict-agg',
      content: { edict_id: 'edict-agg', task_id: 't1', status: 'success', result: { done: true }, metrics: { executionTime: 100 } } as ReportContent,
    });
    const res1 = await shangshu.handleEdict(report1);
    expect(Array.isArray(res1)).toBe(true);

    const report2 = createEdictMessage('gongbu', 'shangshu', 'report', {
      edict_id: 'edict-agg',
      content: { edict_id: 'edict-agg', task_id: 't2', status: 'success', result: { done: true }, metrics: { executionTime: 200 } } as ReportContent,
    });
    const res2 = await shangshu.handleEdict(report2);
    const finalReport = (res2 as EdictMessage[])[0];
    expect(finalReport.to).toBe('emperor');
    expect(finalReport.type).toBe('report');
  });
});

describe('Ministry Agents', () => {
  it('HubuAgent performs data analysis', async () => {
    const hubu = new HubuAgent();
    const msg = createEdictMessage('shangshu', 'hubu', 'dispatch', {
      edict_id: 'edict-h',
      content: { tasks: [{ id: 't1', description: '数据分析报表统计' }] },
    });
    const result = await hubu.handleEdict(msg);
    expect(result.to).toBe('shangshu');
    expect(result.type).toBe('report');
    const report = result.payload.content as ReportContent;
    expect(report.status).toBe('success');
  });

  it('LibuAgent writes documentation', async () => {
    const libu = new LibuAgent();
    const doc = libu.writeDocumentation('t1', '编写API接口文档');
    expect(doc.doc_type).toBe('api_doc');
    expect(doc.sections.length).toBeGreaterThan(0);
  });

  it('BingbuAgent develops code and tracks bug fixes', async () => {
    const bingbu = new BingbuAgent();
    expect(bingbu.getBugFixCount()).toBe(0);
    const result = bingbu.developCode('t1', '修复登录页面的bug');
    expect(result.action).toBe('fix');
    expect(bingbu.getBugFixCount()).toBe(1);
  });

  it('XingbuAgent performs security audit', async () => {
    const xingbu = new XingbuAgent();
    const audit = xingbu.performAudit('t1', '检查sql注入和权限管理');
    expect(audit.findings.length).toBeGreaterThan(0);
    expect(audit.passed).toBe(false);
  });

  it('GongbuAgent runs CI/CD pipeline', async () => {
    const gongbu = new GongbuAgent();
    const result = gongbu.runPipeline('t1', '构建并部署到生产环境');
    expect(['deploy', 'build']).toContain(result.action);
  });

  it('LibuHRAgent registers and assesses agents', () => {
    const libuhr = new LibuHRAgent();
    const reg = libuhr.registerAgent('bingbu', ['develop_code', 'fix_bug']);
    expect(reg.status).toBe('active');
    expect(libuhr.getRegistrySize()).toBe(1);

    const assessment = libuhr.assessPerformance('bingbu');
    expect(['S', 'A', 'B', 'C', 'D']).toContain(assessment.rating);
  });
});

describe('ZaochaoAgent', () => {
  it('generates morning report', () => {
    const zaochao = new ZaochaoAgent();
    const report = zaochao.generateMorningReport();
    expect(report.type).toBe('morning_report');
    expect(report.metrics.active_agents).toBe(12);
    expect(zaochao.getBroadcastCount()).toBe(1);
  });

  it('performs health check', () => {
    const zaochao = new ZaochaoAgent();
    const health = zaochao.performHealthCheck();
    expect(health.status).toBe('healthy');
    expect(health.checks.length).toBe(8);
  });
});

describe('HonorsSystem', () => {
  it('grants honors to agents', () => {
    const system = new HonorsSystem();
    const grant = system.grantHonor('emperor', 'ri_li_wan_ji', '完成任务目标');
    expect(grant).toBeTruthy();
    expect(grant!.honor_id).toBe('ri_li_wan_ji');
  });

  it('prevents duplicate grants', () => {
    const system = new HonorsSystem();
    system.grantHonor('emperor', 'ri_li_wan_ji', 'first');
    const duplicate = system.grantHonor('emperor', 'ri_li_wan_ji', 'duplicate');
    expect(duplicate).toBeNull();
  });

  it('checks eligibility based on task completion', () => {
    const system = new HonorsSystem();
    for (let i = 0; i < 100; i++) {
      system.recordTaskCompletion('bingbu', true);
    }
    const honors = system.getAgentHonors('bingbu');
    const hasRili = honors.some(h => h.honor_id === 'ri_li_wan_ji');
    expect(hasRili).toBe(true);
  });

  it('auto-grants honors when conditions met', () => {
    const system = new HonorsSystem();
    for (let i = 0; i < 100; i++) {
      system.recordTaskCompletion('hubu', true);
    }
    const honors = system.getAgentHonors('hubu');
    expect(honors.length).toBeGreaterThan(0);
  });

  it('tracks rejection count for menxia honor', () => {
    const system = new HonorsSystem();
    for (let i = 0; i < 10; i++) {
      system.recordRejection('menxia');
    }
    system.recordTaskCompletion('menxia', true);
    const honors = system.getAgentHonors('menxia');
    const hasFengbo = honors.some(h => h.honor_id === 'feng_bo_zhi_jian');
    expect(hasFengbo).toBe(true);
  });
});

describe('HonorsRegistry', () => {
  it('loads all 18 honors from DYNASTY_HONORS', () => {
    const registry = new HonorsRegistry();
    expect(registry.getSize()).toBe(18);
  });

  it('filters by rarity', () => {
    const registry = new HonorsRegistry();
    const mythic = registry.getByRarity(6);
    expect(mythic.length).toBe(1);
    expect(mythic[0].id).toBe('jiu_gui_yi');
  });
});

describe('Full Edict Flow: Emperor -> Taizi -> Zhongshu -> Menxia -> Shangshu -> Ministries -> Report', () => {
  it('executes complete edict pipeline for "修缮防火墙"', async () => {
    const emperor = new EmperorAgent();
    const taizi = new TaiziAgent();
    const zhongshu = new ZhongshuAgent();
    const menxia = new MenxiaAgent();
    const shangshu = new ShangshuAgent();
    const hubu = new HubuAgent();
    const bingbu = new BingbuAgent();
    const xingbu = new XingbuAgent();

    // Step 1: Emperor issues edict
    const { message: edictMsg, result: edictResult } = emperor.issueEdict('修缮防火墙', 'cli', 'high');
    expect(edictResult.status).toBe('issued');
    expect(edictMsg.to).toBe('taizi');

    // Step 2: Taizi classifies and forwards to Zhongshu
    const taiziResult = await taizi.handleEdict(edictMsg) as EdictMessage;
    expect(taiziResult.to).toBe('zhongshu');
    const classification = taizi.classifyMessage('修缮防火墙');
    expect(classification.is_edict).toBe(true);

    // Step 3: Zhongshu drafts memorial to Menxia
    const memorialResult = await zhongshu.handleEdict(taiziResult) as EdictMessage;
    expect(memorialResult.type).toBe('memorial');
    expect(memorialResult.to).toBe('menxia');

    // Step 4: Menxia reviews and approves
    const reviewResult = await menxia.handleEdict(memorialResult) as EdictMessage;
    expect(reviewResult.type).toBe('review');
    expect(reviewResult.to).toBe('shangshu');

    // Step 5: Shangshu dispatches to ministries
    const plan = zhongshu.draftPlan(edictResult.edict_id, '修缮防火墙', ['修复', '安全', '防火墙']);
    const dispatchMessages = shangshu.createDispatchMessages(edictResult.edict_id, plan.subtasks);
    expect(dispatchMessages.length).toBeGreaterThan(0);

    // Step 6: Ministries execute and report
    const ministryReports: EdictMessage[] = [];
    for (const dispatch of dispatchMessages) {
      let report: EdictMessage;
      switch (dispatch.to) {
        case 'hubu': report = await hubu.handleEdict(dispatch); break;
        case 'xingbu': report = await xingbu.handleEdict(dispatch); break;
        default: report = await bingbu.handleEdict(dispatch); break;
      }
      ministryReports.push(report);
    }

    // Step 7: Shangshu aggregates and sends to Emperor
    for (const report of ministryReports) {
      const responses = await shangshu.handleEdict(report) as EdictMessage[];
      if (Array.isArray(responses)) {
        for (const resp of responses) {
          if (resp.to === 'emperor' && resp.type === 'report') {
            const finalContent = resp.payload.content as ReportContent;
            expect(finalContent.status).toBeTruthy();
          }
        }
      }
    }
  });
});
