import React, { useState } from 'react';
import { skillsData } from '../../data/portfolioData';
import type { SkillCategory } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

interface CategoryFilter {
  id: 'all' | SkillCategory;
  label: string;
}

const categories: CategoryFilter[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases & Data' },
  { id: 'messaging', label: 'Messaging & Queues' },
  { id: 'auth', label: 'Authentication' },
  { id: 'cloud', label: 'AWS / Cloud' },
  { id: 'devops', label: 'DevOps & Infra' },
  { id: 'tools', label: 'Tools & Monorepo' },
];

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategory>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          title="Technical Skills"
          subtitle="Technologies, databases, message brokers, cloud services, and tools I work with in backend development."
        />

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'px-4 py-2 text-xs font-mono rounded-lg border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500',
                activeCategory === cat.id
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-semibold shadow-md shadow-cyan-950'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/60'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className={cn(
                'glass-panel p-4 sm:p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group',
                skill.highlighted
                  ? 'border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/80'
                  : 'border-slate-800/60 opacity-90 hover:opacity-100'
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'w-2 h-2 rounded-full',
                    skill.highlighted ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'
                  )}
                />
                <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>
              </div>

              <Badge variant="slate" size="sm" className="capitalize text-[10px]">
                {skill.category}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
