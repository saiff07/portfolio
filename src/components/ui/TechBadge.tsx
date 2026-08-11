import React from 'react';
import { cn } from '../../utils/cn';

export interface TechBadgeProps {
  name: string;
  category?: string;
  highlighted?: boolean;
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, highlighted = false, className }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md border transition-all duration-200',
        highlighted
          ? 'bg-cyan-950/40 text-cyan-300 border-cyan-500/40 shadow-xs shadow-cyan-950'
          : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-slate-100',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          highlighted ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'
        )}
      />
      {name}
    </span>
  );
};
