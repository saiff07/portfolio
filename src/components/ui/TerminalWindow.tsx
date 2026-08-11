import React from 'react';
import { CopyButton } from './CopyButton';
import { cn } from '../../utils/cn';

export interface TerminalTab {
  id: string;
  label: string;
  command: string;
  output: string;
  language?: string;
}

export interface TerminalWindowProps {
  title?: string;
  tabs?: TerminalTab[];
  className?: string;
}

const defaultTabs: TerminalTab[] = [
  {
    id: 'architecture',
    label: 'system_architecture.yaml',
    command: 'cat system_architecture.yaml',
    output: `version: '3.8'
services:
  api_gateway:
    image: custom/api-gateway:v2.4
    ports: ["443:8443"]
    environment:
      RATE_LIMIT_ALG: "sliding_window"
      MAX_RPS: 10000
    depends_on: [redis_cluster]

  event_mesh:
    image: custom/task-mesh:v1.9
    environment:
      KAFKA_BROKERS: "kafka-1:9092,kafka-2:9092"
      WORKER_POOL: 64
    deploy:
      replicas: 8`,
  },
  {
    id: 'health',
    label: 'curl /api/v1/health',
    command: 'curl -i -X GET https://api.portfolio.internal/health',
    output: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
X-Response-Time: 0.8ms
X-Cluster-Region: us-west-2

{
  "status": "HEALTHY",
  "uptime_seconds": 31536000,
  "metrics": {
    "p99_latency_ms": 1.2,
    "active_goroutines": 1420,
    "db_connection_pool": "38/50 active"
  }
}`,
  },
  {
    id: 'go-engine',
    label: 'dispatcher.go',
    command: 'head -n 12 core/dispatcher.go',
    output: `package core

type TaskDispatcher struct {
    workerPool chan chan Task
    jobQueue   chan Task
    maxWorkers int
}

func NewDispatcher(maxWorkers int) *TaskDispatcher {
    pool := make(chan chan Task, maxWorkers)
    return &TaskDispatcher{workerPool: pool, maxWorkers: maxWorkers}
}`,
  },
];

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = 'bash ~ backend-node-01',
  tabs = defaultTabs,
  className,
}) => {
  const [activeTabId, setActiveTabId] = React.useState<string>(tabs[0]?.id || '');
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  React.useEffect(() => {
    if (tabs.length > 0 && !tabs.find((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id);
    }
  }, [tabs, activeTabId]);

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden border border-slate-800 bg-[#090d16]/95 backdrop-blur-md shadow-2xl shadow-cyan-950/20 font-mono text-xs text-slate-300',
        className
      )}
    >
      {/* MacOS Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 select-none">
        {/* Window controls */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>
        
        {/* Terminal Title */}
        <span className="text-slate-400 text-[11px] font-mono truncate px-4">
          {title}
        </span>

        {/* Copy Button */}
        <div className="flex-shrink-0">
          <CopyButton textToCopy={activeTab?.output || ''} label="Copy Output" />
        </div>
      </div>

      {/* Tab Bar (Dedicated Row if multiple tabs exist) */}
      {tabs.length > 1 && (
        <div className="flex items-center bg-slate-950 border-b border-slate-800/80 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={cn(
                  'px-4 py-2 text-[11px] border-r border-slate-800/80 transition-all cursor-pointer whitespace-nowrap font-mono flex items-center gap-1.5',
                  isActive
                    ? 'bg-slate-900/40 text-cyan-300 border-b-2 border-b-cyan-500 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
                )}
              >
                <span className={cn('w-1.5 h-1.5 rounded-full', isActive ? 'bg-cyan-400' : 'bg-transparent')} />
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Terminal Body */}
      <div className="p-4 overflow-x-auto space-y-3 leading-relaxed">
        <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800/60 pb-2">
          <span className="text-emerald-400 font-bold">$</span>
          <span className="text-slate-200">{activeTab?.command || ''}</span>
        </div>

        <pre className="text-slate-300 whitespace-pre font-mono text-xs overflow-x-auto">
          <code>{activeTab?.output || ''}</code>
        </pre>
      </div>
    </div>
  );
};
