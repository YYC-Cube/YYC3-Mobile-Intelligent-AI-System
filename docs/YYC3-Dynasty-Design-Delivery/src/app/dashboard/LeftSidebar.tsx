import React from 'react';
import { Badge } from '../components/ui/Badge';
import { FileText, Clock, AlertCircle } from 'lucide-react';

const TASKS = [
  { id: 'ED-001', type: '敕书', source: '中书省', status: '待审议', time: '2h', priority: 'high' },
  { id: 'ED-002', type: '密奏', source: '兵部', status: '紧急', time: '15m', priority: 'critical' },
  { id: 'ED-003', type: '堂帖', source: '尚书省', status: '执行中', time: '4h', priority: 'normal' },
  { id: 'ED-004', type: '制书', source: '门下省', status: '已封驳', time: '-', priority: 'high', error: true },
];

export function LeftSidebar() {
  return (
    <div className="w-[240px] flex flex-col space-y-4">
      <h2 className="font-serif text-lg text-imperial-gold tracking-widest border-b border-imperial-gold/30 pb-2 mb-4">待办事务</h2>
      <div className="flex flex-col space-y-3">
        {TASKS.map((task) => (
          <div
            key={task.id}
            className="group relative flex flex-col p-3 bg-imperial-panel rounded border border-imperial-gray/20 hover:border-imperial-gold/50 transition-all duration-200 cursor-pointer hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(212,175,55,0.1)]"
          >
            {/* Status Line */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l ${task.error ? 'bg-imperial-red' : task.priority === 'critical' ? 'bg-imperial-gold' : 'bg-imperial-blue'}`} />
            
            <div className="flex justify-between items-start mb-2 pl-2">
              <span className="font-mono text-xs text-imperial-gray">{task.id}</span>
              <Badge variant={task.error ? 'red' : task.priority === 'critical' ? 'gold' : 'default'}>{task.type}</Badge>
            </div>
            
            <div className="flex items-center space-x-2 pl-2 mb-2 text-imperial-text text-sm font-medium">
              <FileText className="w-4 h-4 text-imperial-gold" />
              <span>{task.source}呈递</span>
            </div>
            
            <div className="flex justify-between items-center pl-2 text-xs text-imperial-gray">
              <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {task.time}</span>
              <span className={task.error ? 'text-imperial-red' : 'text-imperial-green'}>{task.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
