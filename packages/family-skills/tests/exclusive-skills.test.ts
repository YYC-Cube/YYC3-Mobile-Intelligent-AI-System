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
import type { SkillExecutionContext } from '@yyc3/family-agents';
import { intentEnrichmentSkill, dialogueContextSkill } from '../src/skills/exclusive/family/qianhang-skills.js';
import { causalReasoningSkill, knowledgeSynthesisSkill } from '../src/skills/exclusive/family/thinker-skills.js';
import { seasonalForecastSkill, riskAssessmentSkill } from '../src/skills/exclusive/family/prophet-skills.js';
import { userProfilingSkill, skillMatchingSkill } from '../src/skills/exclusive/family/bole-skills.js';
import { workflowComposerSkill, crisisResponseSkill } from '../src/skills/exclusive/family/tianshu-skills.js';
import { owaspScannerSkill, incidentTriageSkill } from '../src/skills/exclusive/family/guardian-skills.js';
import { architectureReviewSkill, testStrategySkill } from '../src/skills/exclusive/family/grandmaster-skills.js';
import { contentPolishSkill, multimodalComposeSkill } from '../src/skills/exclusive/family/grace-skills.js';
import {
  strategicPrioritySkill, requirementStructureSkill,
  planDraftingSkill, planReviewSkill,
  dispatchOptimizeSkill, dataAggregationSkill,
  docGenerationSkill, codeImplementSkill,
  vulnScanSkill, buildPipelineSkill,
  agentEvaluateSkill, healthCheckSkill,
} from '../src/skills/exclusive/dynasty/dynasty-skills.js';
import { allExclusiveSkills, familyExclusiveSkills, dynastyExclusiveSkills } from '../src/skills/exclusive/index.js';
import { allSkills } from '../src/skills/index.js';

const ctx: SkillExecutionContext = { params: {}, memberId: 'qianhang', sessionId: 'test' };

function makeCtx(params: Record<string, unknown>): SkillExecutionContext {
  return { ...ctx, params };
}

describe('Family Exclusive Skills', () => {
  describe('QianHang — Intent Enrichment', () => {
    it('enriches intent with entities and sentiment', async () => {
      const result = await intentEnrichmentSkill.execute(makeCtx({
        intent: { primary: 'code', confidence: 0.8, raw: '请帮我修复bug，紧急！' },
        context: { history: [1, 2, 3] },
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.primary).toBe('code');
      expect(data.confidence).toBeGreaterThan(0.75);
      expect(data.sentiment).toBeDefined();
    });

    it('validates requires intent object', () => {
      const v = intentEnrichmentSkill.validate?.({});
      expect(v?.valid).toBe(false);
    });
  });

  describe('QianHang — Dialogue Context', () => {
    it('manages dialogue context', async () => {
      const result = await dialogueContextSkill.execute(makeCtx({
        messages: [
          { role: 'user', text: '分析数据报表' },
          { role: 'user', text: '推荐合适的数据分析工具' },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.turnCount).toBe(2);
      expect(data.dominantTopic).toBe('data');
    });
  });

  describe('Thinker — Causal Reasoning', () => {
    it('detects causal relationships', async () => {
      const result = await causalReasoningSkill.execute(makeCtx({
        variables: [
          { name: 'temperature', values: [20, 22, 25, 28, 30, 32, 35] },
          { name: 'sales', values: [100, 120, 150, 180, 200, 210, 230] },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.causalPairs.length).toBeGreaterThan(0);
      expect(data.strongestCausal).toBeDefined();
    });
  });

  describe('Thinker — Knowledge Synthesis', () => {
    it('synthesizes insights from multiple sources', async () => {
      const result = await knowledgeSynthesisSkill.execute(makeCtx({
        sources: [
          { id: 's1', findings: ['performance is good', 'memory usage high'], confidence: 0.9, domain: 'monitoring' },
          { id: 's2', findings: ['performance stable', 'latency increasing'], confidence: 0.8, domain: 'analytics' },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.sourceCount).toBe(2);
      expect(data.consensus.length).toBeGreaterThan(0);
    });
  });

  describe('Prophet — Seasonal Forecast', () => {
    it('detects seasonality and forecasts', async () => {
      const data = Array.from({ length: 24 }, (_, i) => 100 + 20 * Math.sin(i * Math.PI / 6));
      const result = await seasonalForecastSkill.execute(makeCtx({ data, forecastSteps: 6 }));
      expect(result.success).toBe(true);
      const r = result.data as any;
      expect(r.forecasts.length).toBe(6);
      expect(r.forecasts[0].value).toBeDefined();
      expect(r.forecasts[0].lower).toBeLessThan(r.forecasts[0].value);
      expect(r.forecasts[0].upper).toBeGreaterThan(r.forecasts[0].value);
    });
  });

  describe('Prophet — Risk Assessment', () => {
    it('assesses and scores risks', async () => {
      const result = await riskAssessmentSkill.execute(makeCtx({
        risks: [
          { id: 'r1', category: 'tech', description: 'Server overload', probability: 0.8, impact: 0.9 },
          { id: 'r2', category: 'security', description: 'Minor XSS', probability: 0.3, impact: 0.2 },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.assessed.length).toBe(2);
      expect(data.topRisk.id).toBe('r1');
    });
  });

  describe('Bole — User Profiling', () => {
    it('builds user profiles', async () => {
      const result = await userProfilingSkill.execute(makeCtx({
        userId: 'user-1',
        behaviors: [
          { action: 'query', target: '代码分析', timestamp: Date.now() },
          { action: 'query', target: '数据分析', timestamp: Date.now() },
          { action: 'click', target: 'security audit', timestamp: Date.now() },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.userId).toBe('user-1');
      expect(data.topInterests.length).toBeGreaterThan(0);
    });
  });

  describe('Bole — Skill Matching', () => {
    it('matches needs to candidates', async () => {
      const result = await skillMatchingSkill.execute(makeCtx({
        needs: [{ keywords: ['data', 'analysis'], priority: 'high', domain: 'analytics' }],
        candidates: [
          { id: 'thinker', capabilities: ['analysis', 'data', 'insight'], domain: 'analytics' },
          { id: 'guardian', capabilities: ['security', 'audit'], domain: 'security' },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.topMatch.candidateId).toBe('thinker');
    });
  });

  describe('TianShu — Workflow Composer', () => {
    it('composes multi-step workflows', async () => {
      const result = await workflowComposerSkill.execute(makeCtx({
        objective: '分析数据并检测安全风险，然后生成报表',
        availableAgents: [
          { id: 'thinker', capabilities: ['analysis'] },
          { id: 'guardian', capabilities: ['security'] },
          { id: 'grace', capabilities: ['creative'] },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.stages.length).toBeGreaterThan(0);
      expect(data.totalStages).toBeGreaterThan(1);
    });
  });

  describe('TianShu — Crisis Response', () => {
    it('assembles crisis response', async () => {
      const result = await crisisResponseSkill.execute(makeCtx({
        incident: { type: 'security-breach', severity: 'critical', description: 'Data breach detected', affectedSystems: ['db-primary'] },
        availableAgents: [{ id: 'guardian' }, { id: 'tianshu' }],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.severity).toBe('critical');
      expect(data.playbook.length).toBeGreaterThan(0);
      expect(data.escalation).toBe('escalate-to-emperor');
    });
  });

  describe('Guardian — OWASP Scanner', () => {
    it('detects OWASP vulnerabilities', async () => {
      const result = await owaspScannerSkill.execute(makeCtx({
        target: 'const password = "hardcoded123";\neval(userInput);\ninnerHTML = data;',
        scanType: 'code',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.findings.length).toBeGreaterThan(0);
      expect(data.passed).toBe(false);
    });
  });

  describe('Guardian — Incident Triage', () => {
    it('triages security incidents', async () => {
      const result = await incidentTriageSkill.execute(makeCtx({
        incidents: [
          { type: 'sql-injection', source: 'waf', description: 'SQL injection attempt', indicators: ['DROP TABLE'] },
          { type: 'brute-force', source: 'auth', description: 'Login brute force', indicators: [] },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.triaged.length).toBe(2);
      expect(data.severityCounts.critical).toBeGreaterThan(0);
    });
  });

  describe('Grandmaster — Architecture Review', () => {
    it('reviews architecture quality', async () => {
      const result = await architectureReviewSkill.execute(makeCtx({
        components: [
          { id: 'auth', type: 'service', dependencies: ['db', 'cache'], responsibilities: ['login', 'logout', 'token-refresh'] },
          { id: 'api', type: 'gateway', dependencies: ['auth', 'core'], responsibilities: ['routing', 'validation'] },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.dimensionScores).toBeDefined();
      expect(data.grade).toBeDefined();
    });
  });

  describe('Grandmaster — Test Strategy', () => {
    it('generates test strategies', async () => {
      const result = await testStrategySkill.execute(makeCtx({
        module: 'AuthService',
        requirements: [
          { id: 'r1', description: 'User login', priority: 'critical', risk: 'high' },
          { id: 'r2', description: 'Token refresh', priority: 'high', risk: 'medium' },
        ],
        testTypes: ['unit', 'integration', 'security'],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.totalTests).toBeGreaterThan(0);
      expect(data.coverageTargets).toBeDefined();
    });
  });

  describe('Grace — Content Polish', () => {
    it('polishes content and identifies issues', async () => {
      const result = await contentPolishSkill.execute(makeCtx({
        content: '这是一个很长的测试内容。我们需要确保内容质量足够好才能发布。其实总的来说这个问题还是很重要的。',
        tone: 'professional',
        language: 'zh',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.polished).toBeDefined();
      expect(data.readabilityScore).toBeGreaterThan(0);
    });
  });

  describe('Grace — Multimodal Compose', () => {
    it('composes multi-format creative content', async () => {
      const result = await multimodalComposeSkill.execute(makeCtx({
        brief: '设计一个AI助手界面',
        formats: ['text', 'image_prompt', 'layout_spec'],
        style: 'minimal',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.outputs.text).toBeDefined();
      expect(data.outputs.image_prompt).toBeDefined();
      expect(data.outputs.layout_spec).toBeDefined();
    });
  });
});

describe('Dynasty Exclusive Skills', () => {
  describe('Emperor — Strategic Priority', () => {
    it('prioritizes tasks by strategy', async () => {
      const result = await strategicPrioritySkill.execute(makeCtx({
        tasks: [
          { id: 't1', title: 'Fix security hole', urgency: 1, impact: 0.9, effort: 0.3 },
          { id: 't2', title: 'Update docs', urgency: 0.3, impact: 0.4, effort: 0.2 },
        ],
        strategy: 'impact_first',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.queue[0].id).toBe('t1');
      expect(data.top3.length).toBeLessThanOrEqual(3);
    });
  });

  describe('Taizi — Requirement Structuring', () => {
    it('structures requirements into subtasks', async () => {
      const result = await requirementStructureSkill.execute(makeCtx({
        requirement: '开发新的安全审计功能。需要分析数据库性能数据。生成API文档。',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.subtasks.length).toBeGreaterThan(0);
      expect(data.assignedMinistries.length).toBeGreaterThan(0);
    });
  });

  describe('Zhongshu — Plan Drafting', () => {
    it('drafts execution plans', async () => {
      const result = await planDraftingSkill.execute(makeCtx({
        requirement: '实现用户认证系统',
        subtasks: [{ description: 'Login API' }, { description: 'Token management' }],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.phases.length).toBe(4);
      expect(data.milestones.length).toBe(4);
    });
  });

  describe('Menxia — Plan Review', () => {
    it('approves well-structured plans', async () => {
      const result = await planReviewSkill.execute(makeCtx({
        plan: {
          phases: [
            { dependencies: [] },
            { dependencies: ['phase-1'] },
            { dependencies: ['phase-2'] },
          ],
          riskAssessment: 'Low risk',
        },
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.verdict).toBe('approved');
    });

    it('rejects incomplete plans', async () => {
      const result = await planReviewSkill.execute(makeCtx({ plan: { phases: [] } }));
      const data = result.data as any;
      expect(['rejected', 'revision_requested']).toContain(data.verdict);
    });
  });

  describe('Shangshu — Dispatch Optimization', () => {
    it('optimizes task dispatch', async () => {
      const result = await dispatchOptimizeSkill.execute(makeCtx({
        tasks: [
          { id: 't1', ministry: 'hubu', priority: 'high', effort: 3, dependencies: [] },
          { id: 't2', ministry: 'bingbu', priority: 'medium', effort: 5, dependencies: [] },
          { id: 't3', ministry: 'hubu', priority: 'low', effort: 1, dependencies: ['t1'] },
        ],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.dispatchOrder.length).toBe(3);
      expect(data.byMinistry.hubu).toBe(2);
    });
  });

  describe('Hubu — Data Aggregation', () => {
    it('computes statistical summaries', async () => {
      const result = await dataAggregationSkill.execute(makeCtx({
        datasets: [
          { id: 'sales', values: [100, 200, 300, 400, 500], label: 'Monthly Sales' },
        ],
        operations: ['mean', 'median', 'sum', 'std'],
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      const stats = data.datasets[0].stats;
      expect(stats.mean).toBe(300);
      expect(stats.median).toBe(300);
      expect(stats.sum).toBe(1500);
    });
  });

  describe('Libu — Documentation Generation', () => {
    it('generates README documentation', async () => {
      const result = await docGenerationSkill.execute(makeCtx({
        metadata: { name: 'TestModule', exports: ['foo', 'bar'], functions: [{ name: 'foo', params: ['x'], returns: 'number', description: 'Computes x' }], types: ['Config'] },
        docType: 'readme',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.content).toContain('TestModule');
      expect(data.sections.length).toBeGreaterThan(0);
    });
  });

  describe('Bingbu — Code Implementation', () => {
    it('generates implementation skeleton', async () => {
      const result = await codeImplementSkill.execute(makeCtx({
        spec: '实现配置管理服务和数据适配器',
        language: 'typescript',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.fileStructure.length).toBeGreaterThan(0);
      expect(data.interfaces.length).toBeGreaterThan(0);
    });
  });

  describe('Xingbu — Vulnerability Scan', () => {
    it('scans for known vulnerabilities', async () => {
      const result = await vulnScanSkill.execute(makeCtx({
        packages: [
          { name: 'lodash', version: '4.17.20' },
          { name: 'jsonwebtoken', version: '8.5.1' },
        ],
        severity: 'medium',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.findings.length).toBeGreaterThan(0);
      expect(data.passed).toBe(false);
    });
  });

  describe('Gongbu — Build Pipeline', () => {
    it('designs build pipeline', async () => {
      const result = await buildPipelineSkill.execute(makeCtx({
        stages: [
          { name: 'lint', type: 'quality', estimatedDuration: 30 },
          { name: 'build', type: 'build', estimatedDuration: 120 },
          { name: 'test', type: 'test', estimatedDuration: 60 },
        ],
        environment: 'production',
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.totalStages).toBe(3);
      expect(data.criticalPathDuration).toBe(210);
    });
  });

  describe('LibuHR — Agent Evaluation', () => {
    it('evaluates agent performance', async () => {
      const result = await agentEvaluateSkill.execute(makeCtx({
        agentId: 'guardian',
        metrics: { tasksCompleted: 50, tasksFailed: 2, avgTime: 200, qualityScore: 0.92 },
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(['S', 'A', 'B', 'C', 'D']).toContain(data.rating);
      expect(data.breakdown.successRate).toBeCloseTo(50 / 52, 1);
    });
  });

  describe('Zaochao — Health Check', () => {
    it('checks system health', async () => {
      const result = await healthCheckSkill.execute(makeCtx({
        agents: [
          { id: 'guardian', status: 'running', queueDepth: 5, errorRate: 0.02, lastActive: Date.now() },
          { id: 'thinker', status: 'running', queueDepth: 200, errorRate: 0.15, lastActive: Date.now() - 600000 },
        ],
        thresholds: { maxQueueDepth: 100, maxErrorRate: 0.1, maxInactiveMs: 300000 },
      }));
      expect(result.success).toBe(true);
      const data = result.data as any;
      expect(data.agentChecks.length).toBe(2);
      expect(data.summary.unhealthy).toBeGreaterThan(0);
      expect(data.broadcast).toBeDefined();
    });
  });
});

describe('Exclusive Skills Exports', () => {
  it('exports 16 family exclusive skills', () => {
    expect(familyExclusiveSkills).toHaveLength(16);
  });

  it('exports 12 dynasty exclusive skills', () => {
    expect(dynastyExclusiveSkills).toHaveLength(12);
  });

  it('exports 28 total exclusive skills', () => {
    expect(allExclusiveSkills).toHaveLength(28);
  });

  it('allSkills includes exclusive skills', () => {
    expect(allSkills.length).toBeGreaterThanOrEqual(63);
  });

  it('each family exclusive skill has unique id', () => {
    const ids = familyExclusiveSkills.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each dynasty exclusive skill has unique id', () => {
    const ids = dynastyExclusiveSkills.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each exclusive skill has owner matching its dynasty agent', () => {
    const dynastyAgents = ['emperor', 'taizi', 'zhongshu', 'menxia', 'shangshu', 'hubu', 'libu', 'bingbu', 'xingbu', 'gongbu', 'libu_hr', 'zaochao'];
    for (const skill of dynastyExclusiveSkills) {
      expect(dynastyAgents).toContain(skill.owner);
    }
  });
});
