import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { TechBadge } from './TechBadge';

export interface TimelineItemProps {
  role: string;
  companyOrInstitution: string;
  period: string;
  location: string;
  typeOrDegree?: string;
  highlights: string[];
  technologies?: string[];
  isLast?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  role,
  companyOrInstitution,
  period,
  location,
  typeOrDegree,
  highlights,
  technologies,
  isLast = false,
}) => {
  return (
    <div className="relative pl-8 sm:pl-10 pb-12 group">
      {/* Timeline vertical connector line */}
      {!isLast && (
        <span
          className="absolute left-[11px] sm:left-[15px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/50 via-slate-800 to-slate-800 group-hover:from-cyan-400 transition-colors duration-300"
          aria-hidden="true"
        />
      )}

      {/* Node Bullet Icon */}
      <span
        className="absolute left-0 top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-slate-900 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-950 group-hover:scale-110 group-hover:bg-cyan-950 transition-all duration-300"
        aria-hidden="true"
      >
        <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
      </span>

      {/* Card Content */}
      <div className="glass-panel glass-panel-hover rounded-xl p-5 sm:p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
              {role}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-emerald-400 font-medium mt-1">
              <span>{companyOrInstitution}</span>
              {typeOrDegree && (
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  {typeOrDegree}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              {period}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {location}
            </span>
          </div>
        </div>

        {/* Bullet Points */}
        <ul className="space-y-2 text-sm text-slate-300 my-4">
          {highlights.map((point, index) => (
            <li key={index} className="flex items-start gap-2 leading-relaxed">
              <span className="text-cyan-400 font-bold shrink-0 mt-1">›</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Tags */}
        {technologies && technologies.length > 0 && (
          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
