import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  glow?: 'none' | 'emerald' | 'cyan';
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = true,
  glow = 'none',
  className,
  ...props
}) => {
  const glowStyles = {
    none: '',
    emerald: 'hover:border-emerald-500/30 hover:shadow-emerald-950/40',
    cyan: 'hover:border-cyan-500/30 hover:shadow-cyan-950/40',
  };

  return (
    <div
      className={cn(
        'glass-panel rounded-xl p-6 transition-all duration-300',
        hoverable && 'glass-panel-hover',
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
