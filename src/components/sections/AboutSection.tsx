import React from 'react';
import { Cpu, MapPin, Database, Server, Activity } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          title="About Me"
          subtitle="Focused on building reliable, scalable, and maintainable backend systems for real-world production products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
              {personalInfo.bio.map((paragraph, index) => (
                <p key={index} className="text-slate-300 text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-4">
                <span className="inline-flex items-center gap-1.5 text-cyan-400">
                  <MapPin className="w-4 h-4" />
                  {personalInfo.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <Cpu className="w-4 h-4" />
                  Core Tech: Node.js, TypeScript & Redis
                </span>
              </div>
            </div>
          </div>

          {/* Right Capability Cards Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {personalInfo.capabilities.map((cap, idx) => (
              <Card key={idx} glow="cyan" className="flex flex-col justify-between p-6">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                    {idx === 0 && <Server className="w-5 h-5" />}
                    {idx === 1 && <Cpu className="w-5 h-5" />}
                    {idx === 2 && <Activity className="w-5 h-5" />}
                    {idx === 3 && <Database className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{cap.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed font-normal">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                  {cap.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
