import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { cn } from '../../utils/cn';

export interface CopyButtonProps {
  textToCopy: string;
  label?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  textToCopy,
  label = 'Copy',
  className,
}) => {
  const { isCopied, copyToClipboard } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copyToClipboard(textToCopy)}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded border transition-all duration-200 cursor-pointer',
        isCopied
          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700 hover:text-white',
        className
      )}
      aria-label={`Copy ${textToCopy} to clipboard`}
    >
      {isCopied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};
