import React from 'react';
import { cn } from '../../utils/cn';

export interface SectionHeadingProps {
  number?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  title,
  subtitle,
  centered = false,
  className,
}) => {
  return (
    <div className={cn('mb-12', centered && 'text-center', className)}>
      <div className={cn('inline-flex items-center gap-2 mb-2', centered && 'justify-center')}>
        {number && (
          <span className="font-mono text-sm text-cyan-400 font-semibold tracking-wider">
            {number}.
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">{title}</h2>
      </div>
      <div
        className={cn(
          'w-20 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mb-3',
          centered && 'mx-auto'
        )}
      />
      {subtitle && (
        <p className="text-slate-400 text-base max-w-2xl font-normal leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};
