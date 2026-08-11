import React from 'react';
import { GraduationCap, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          title="Education"
          subtitle="Academic groundwork in Computer Science and Information Technology."
        />

        <div className="space-y-6">
          <h3 className="text-lg font-mono font-bold text-slate-200 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            Academic Qualification
          </h3>

          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-xl font-bold text-slate-100">{edu.degree}</h4>
                  <p className="text-emerald-400 font-medium text-sm">{edu.institution}</p>
                  <p className="text-slate-400 text-xs font-mono mt-0.5">{edu.field}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Core Computer Science Subjects:
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {edu.coursesOrHighlights.map((course, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
