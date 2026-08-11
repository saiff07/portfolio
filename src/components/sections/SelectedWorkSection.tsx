import React from 'react';
import { ShieldAlert, Cpu, Database, Activity, Key, Layers } from 'lucide-react';
import { selectedWorkData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { TechBadge } from '../ui/TechBadge';
import { Badge } from '../ui/Badge';

export const SelectedWorkSection: React.FC = () => {
  return (
    <section id="selected-work" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          title="Selected Engineering Work"
          subtitle="Key backend problems solved and production engineering contributions during my work at Fancall Pvt. Ltd."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedWorkData.map((item, idx) => (
            <div
              key={item.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="cyan" size="sm">
                    {idx === 0 && "01 → PAYMENTS"}
                    {idx === 1 && "02 → ASYNC PROCESSING"}
                    {idx === 2 && "03 → DATABASE PERFORMANCE"}
                    {idx === 3 && "04 → REAL-TIME"}
                    {idx === 4 && "05 → AUTHENTICATION"}
                    {idx === 5 && "06 → ARCHITECTURE"}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-400">
                    Product-based Startup
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-cyan-300 mt-1 mb-4">{item.subtitle}</p>

                {/* Problem Statement */}
                <div className="mb-4 bg-slate-950/70 rounded-xl p-4 border border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>The Engineering Challenge</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{item.problem}</p>
                </div>

                {/* Technical Solution */}
                <div className="mb-4 bg-slate-950/70 rounded-xl p-4 border border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                    {idx === 0 && <Database className="w-3.5 h-3.5 shrink-0" />}
                    {idx === 1 && <Cpu className="w-3.5 h-3.5 shrink-0" />}
                    {idx === 2 && <Database className="w-3.5 h-3.5 shrink-0" />}
                    {idx === 3 && <Activity className="w-3.5 h-3.5 shrink-0" />}
                    {idx === 4 && <Key className="w-3.5 h-3.5 shrink-0" />}
                    {idx === 5 && <Layers className="w-3.5 h-3.5 shrink-0" />}
                    <span>Engineering Approach & Solution</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{item.solution}</p>
                </div>

                {/* Impact */}
                <div className="mb-6 px-1">
                  <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    System Impact:
                  </span>
                  <p className="text-slate-300 text-xs leading-relaxed italic">{item.impact}</p>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
