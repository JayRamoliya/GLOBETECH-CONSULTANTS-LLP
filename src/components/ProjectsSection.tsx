import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS_CONTENT, type ProjectItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

export function ProjectsSection({ onSelectProject, onViewAllProjects }: ProjectsSectionProps) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#36A82B]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#36A82B] uppercase">
                {PROJECTS_CONTENT.eyebrow}
              </span>
            </div>
            <h2
              id="projects-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#07172F] tracking-tight"
            >
              {PROJECTS_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-[1.7]">
              {PROJECTS_CONTENT.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProjects}
            className="self-start lg:self-end inline-flex items-center gap-2.5 px-6 py-3 rounded-lg border border-[#0869C8] text-[#0869C8] hover:bg-[#0869C8] hover:text-white text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2"
          >
            <span>{PROJECTS_CONTENT.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Column Project Grid */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {PROJECTS_CONTENT.items.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View sample project details for ${project.name}`}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-[0_8px_28px_rgba(7,23,47,0.04)] hover:shadow-[0_18px_42px_rgba(7,23,47,0.10)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0869C8] focus-visible:ring-offset-2"
            >
              {/* Image with Subtle Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex-1 flex flex-col p-6 sm:p-7">
                {/* Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="text-[#36A82B] font-semibold">{project.category}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#0869C8]" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold text-[#07172F] group-hover:text-[#0869C8] transition-colors duration-200 leading-snug">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-[1.68] flex-1">
                  {project.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0869C8]">
                  <span>View Sample Brief</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
