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

export interface UnifiedTask {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  source: 'family' | 'dynasty' | 'external';
  assignedTo: Array<{
    architecture: 'family' | 'dynasty';
    id: string;
  }>;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: unknown;
  createdAt: number;
  completedAt?: number;
  metadata?: Record<string, unknown>;
}

export interface UnifiedTaskResult {
  taskId: string;
  status: 'success' | 'partial' | 'failed';
  familyResult?: unknown;
  dynastyResult?: unknown;
  executionTime: number;
}

export class UnifiedTaskManager {
  private tasks: Map<string, UnifiedTask> = new Map();
  private taskCounter = 0;

  createTask(params: {
    description: string;
    priority?: UnifiedTask['priority'];
    source?: UnifiedTask['source'];
    assignedTo?: UnifiedTask['assignedTo'];
    metadata?: Record<string, unknown>;
  }): UnifiedTask {
    this.taskCounter++;
    const task: UnifiedTask = {
      id: `utask-${Date.now()}-${this.taskCounter.toString(36)}`,
      description: params.description,
      priority: params.priority ?? 'medium',
      source: params.source ?? 'external',
      assignedTo: params.assignedTo ?? [],
      status: 'pending',
      createdAt: Date.now(),
      metadata: params.metadata,
    };
    this.tasks.set(task.id, task);
    return task;
  }

  assignToArchitecture(
    taskId: string,
    architecture: 'family' | 'dynasty',
    agentId: string,
  ): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;

    const existing = task.assignedTo.find((a) => a.architecture === architecture);
    if (existing) {
      existing.id = agentId;
    } else {
      task.assignedTo.push({ architecture, id: agentId });
    }

    return true;
  }

  startTask(taskId: string): boolean {
    const task = this.tasks.get(taskId);
    if (!task || task.status !== 'pending') return false;
    task.status = 'in_progress';
    return true;
  }

  completeTask(taskId: string, result: unknown): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;
    task.status = 'completed';
    task.completedAt = Date.now();
    task.result = result;
    return true;
  }

  failTask(taskId: string, error: string): boolean {
    const task = this.tasks.get(taskId);
    if (!task) return false;
    task.status = 'failed';
    task.completedAt = Date.now();
    task.result = { error };
    return true;
  }

  getTask(taskId: string): UnifiedTask | undefined {
    return this.tasks.get(taskId);
  }

  getTasksByStatus(status: UnifiedTask['status']): UnifiedTask[] {
    return Array.from(this.tasks.values()).filter((t) => t.status === status);
  }

  getTasksByArchitecture(architecture: 'family' | 'dynasty'): UnifiedTask[] {
    return Array.from(this.tasks.values()).filter((t) =>
      t.assignedTo.some((a) => a.architecture === architecture),
    );
  }

  getStats(): {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    failed: number;
    familyTasks: number;
    dynastyTasks: number;
    dualTasks: number;
  } {
    const tasks = Array.from(this.tasks.values());
    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'pending').length,
      inProgress: tasks.filter((t) => t.status === 'in_progress').length,
      completed: tasks.filter((t) => t.status === 'completed').length,
      failed: tasks.filter((t) => t.status === 'failed').length,
      familyTasks: tasks.filter((t) => t.assignedTo.some((a) => a.architecture === 'family'))
        .length,
      dynastyTasks: tasks.filter((t) => t.assignedTo.some((a) => a.architecture === 'dynasty'))
        .length,
      dualTasks: tasks.filter(
        (t) =>
          t.assignedTo.some((a) => a.architecture === 'family') &&
          t.assignedTo.some((a) => a.architecture === 'dynasty'),
      ).length,
    };
  }
}
