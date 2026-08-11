import React from 'react';
import { experienceData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { TimelineItem } from '../ui/Timeline';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          title="Professional Experience"
          subtitle="Real-world production engineering experience building backend systems at a fast-growing startup."
        />

        <div className="mt-8">
          {experienceData.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              role={exp.role}
              companyOrInstitution={exp.company}
              period={exp.period}
              location={exp.location}
              typeOrDegree={exp.companyType || exp.type}
              highlights={exp.highlights}
              technologies={exp.technologies}
              isLast={index === experienceData.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
