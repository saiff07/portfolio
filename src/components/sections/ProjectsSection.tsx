import React, { useState } from 'react';
import { ExternalLink, Layers, Activity } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { TechBadge } from '../ui/TechBadge';
import { GithubIcon } from '../ui/Icons';
import { cn } from '../../utils/cn';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured Only' },
    { id: 'Distributed Systems', label: 'Distributed Systems' },
    { id: 'API Gateway', label: 'API Gateway' },
    { id: 'Database / Cache', label: 'Database & Cache' },
  ];

  const filteredProjects = projectsData.filter((proj) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'featured') return proj.featured;
    return proj.category === selectedFilter;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          title="Backend & Systems Projects"
          subtitle="Production-ready engines, distributed message brokers, API gateways, and cloud data synchronizers."
        />

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setSelectedFilter(filter.id)}
              className={cn(
                'px-4 py-2 text-xs font-mono rounded-lg border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500',
                selectedFilter === filter.id
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-semibold shadow-md shadow-cyan-950'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/60'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <Badge variant="cyan" size="sm" icon={<Layers className="w-3 h-3" />}>
                    {project.category}
                  </Badge>

                  {project.metrics && (
                    <Badge variant="emerald" size="sm" icon={<Activity className="w-3 h-3" />}>
                      {project.metrics}
                    </Badge>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-cyan-300 mt-1 mb-4">{project.subtitle}</p>

                {/* Main Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{project.description}</p>

                {/* Architecture Highlights */}
                {project.architectureHighlights.length > 0 && (
                  <div className="mb-6 bg-slate-950/60 rounded-xl p-4 border border-slate-800/80">
                    <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      System Architecture Highlights:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {project.architectureHighlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold shrink-0">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Card Footer: Tech Tags & Links */}
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors focus:outline-none focus:ring-1 focus:ring-cyan-500 rounded p-1"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors focus:outline-none focus:ring-1 focus:ring-emerald-500 rounded p-1"
                        aria-label={`Live demo/API docs for ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live / Swagger</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
