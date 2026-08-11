import React from 'react';
import { CopyButton } from './CopyButton';
import { cn } from '../../utils/cn';

export interface TerminalTab {
  id: string;
  label: string;
  command: string;
  output: string;
}

export interface RotatingTerminalWindowProps {
  title?: string;
  tabs: TerminalTab[];
  className?: string;
  interval?: number;
}

export const RotatingTerminalWindow: React.FC<RotatingTerminalWindowProps> = ({
  title = 'bash ~ backend-node-01',
  tabs,
  className,
}) => {
  const [activeTabId, setActiveTabId] = React.useState<string>(tabs[0]?.id || '');
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const [codeToShow, setCodeToShow] = React.useState(activeTab?.output || '');
  const [commandToShow, setCommandToShow] = React.useState(activeTab?.command || '');
  const [prevCode, setPrevCode] = React.useState<string>('');
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  // Sync activeTabId if tabs change
  React.useEffect(() => {
    if (tabs.length > 0 && !tabs.find((t) => t.id === activeTabId)) {
      const firstTab = tabs[0];
      setActiveTabId(firstTab.id);
      setCodeToShow(firstTab.output);
      setCommandToShow(firstTab.command);
    }
  }, [tabs, activeTabId]);

  // Transition handler
  const transitionToTab = React.useCallback((tabId: string) => {
    const nextTab = tabs.find((t) => t.id === tabId);
    if (!nextTab) return;

    setPrevCode(codeToShow);
    setCodeToShow(nextTab.output);
    setCommandToShow(nextTab.command);
    setIsTransitioning(true);
    setActiveTabId(tabId);

    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500); // 500ms crossfade duration
    
    return () => clearTimeout(timer);
  }, [tabs, codeToShow]);

  const handleTabClick = (tabId: string) => {
    if (tabId === activeTabId || isTransitioning) return;
    transitionToTab(tabId);
  };

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden border border-slate-800 bg-[#090d16]/95 backdrop-blur-md shadow-2xl shadow-cyan-950/20 font-mono text-xs text-slate-300 transition-all duration-300 flex flex-col',
        className
      )}
    >
      {/* MacOS Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 select-none flex-shrink-0">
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

      {/* Tab Bar */}
      {tabs.length > 1 && (
        <div className="flex items-center bg-slate-950 border-b border-slate-800/80 overflow-x-auto no-scrollbar flex-shrink-0">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className={cn(
                  'px-4 py-2 text-[11px] border-r border-slate-800/80 transition-all duration-300 cursor-pointer whitespace-nowrap font-mono flex items-center gap-1.5',
                  isActive
                    ? 'bg-slate-900/40 text-cyan-300 border-b-2 border-b-cyan-500 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/10'
                )}
              >
                <span className={cn('w-1.5 h-1.5 rounded-full transition-all duration-350', isActive ? 'bg-cyan-400' : 'bg-transparent')} />
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Terminal Body with Stable Height */}
      <div className="p-4 overflow-hidden space-y-3 leading-relaxed h-[350px] flex flex-col justify-start flex-shrink-0">
        {/* Command line */}
        <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800/60 pb-2 flex-shrink-0">
          <span className="text-emerald-400 font-bold">$</span>
          <span className="text-slate-200 transition-all duration-300">
            {commandToShow}
          </span>
        </div>

        {/* Code Output block with crossfade transition */}
        <div className="flex-1 relative overflow-auto no-scrollbar">
          {isTransitioning && (
            <pre
              key={`prev-${prevCode.substring(0, 15)}`}
              className="absolute inset-0 text-slate-300 whitespace-pre font-mono text-xs animate-cross-fade-out pointer-events-none"
            >
              <code>{prevCode}</code>
            </pre>
          )}
          <pre
            key={`curr-${codeToShow.substring(0, 15)}`}
            className={cn(
              'text-slate-300 whitespace-pre font-mono text-xs',
              isTransitioning ? 'animate-cross-fade-in' : 'opacity-100'
            )}
          >
            <code>{codeToShow}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
