import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & LLMs',
  'MERN & Full-Stack',
  'Machine Learning',
  'Data & Java',
];

function ProjectVisual({ motif, title }: { motif: ProjectItem['motif']; title: string }) {
  return (
    <div
      className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5DFCF] dark:border-white/10 bg-gradient-to-br from-[#F3EFE6] via-[#ECE8DE] to-[#E8EDF7] dark:from-[#0C101A] dark:via-[#0F1523] dark:to-[#13192B]"
      aria-label={`${title} architectural diagram`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_32%,rgba(229,185,92,0.14)_0%,transparent_52%),radial-gradient(circle_at_76%_68%,rgba(59,130,246,0.14)_0%,transparent_54%)]"
      />
      <svg
        viewBox="0 0 400 180"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical grid */}
        <path
          d="M0 45H400M0 90H400M0 135H400M80 0V180M160 0V180M240 0V180M320 0V180"
          className="stroke-black/6 dark:stroke-white/6"
          strokeWidth="1"
        />

        {motif === 'healthcare' && (
          <>
            <path
              d="M20 96H95L118 52L146 132L174 68L198 96H255"
              className="stroke-[#9A6B16] dark:stroke-[#E5B95C]"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="274" y="48" width="96" height="84" rx="10" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="1.8" />
            <path d="M292 74H352M292 92H340M292 110H328" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {motif === 'court' && (
          <>
            <rect x="44" y="36" width="112" height="108" rx="10" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" />
            <path d="M64 62H136M64 82H122M64 102H132M64 122H106" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M168 90H228" className="stroke-black/30 dark:stroke-white/30" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="288" cy="90" r="46" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="1.8" />
            <circle cx="288" cy="90" r="22" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" />
            <circle cx="288" cy="90" r="5" className="fill-[#9A6B16] dark:fill-[#E5B95C]" />
          </>
        )}

        {motif === 'vision' && (
          <>
            <circle cx="150" cy="90" r="48" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" />
            <circle cx="250" cy="90" r="48" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="1.8" />
            <path d="M150 42L200 90L150 138M250 42L200 90L250 138" className="stroke-black/25 dark:stroke-white/25" strokeWidth="1.5" />
            <circle cx="200" cy="90" r="8" className="fill-[#9A6B16] dark:fill-[#E5B95C]" />
          </>
        )}

        {motif === 'attendance' && (
          <>
            <rect x="40" y="34" width="320" height="112" rx="12" className="stroke-black/20 dark:stroke-white/20" strokeWidth="1.5" />
            <rect x="64" y="102" width="32" height="28" rx="4" className="fill-[#9A6B16]/75 dark:fill-[#E5B95C]/80" />
            <rect x="114" y="72" width="32" height="58" rx="4" className="fill-[#1D4ED8]/75 dark:fill-[#6BA0FF]/80" />
            <rect x="164" y="88" width="32" height="42" rx="4" className="fill-[#9A6B16]/75 dark:fill-[#E5B95C]/80" />
            <rect x="214" y="54" width="32" height="76" rx="4" className="fill-[#1D4ED8]/75 dark:fill-[#6BA0FF]/80" />
            <rect x="264" y="66" width="32" height="64" rx="4" className="fill-[#9A6B16]/75 dark:fill-[#E5B95C]/80" />
            <rect x="314" y="80" width="32" height="50" rx="4" className="fill-[#1D4ED8]/75 dark:fill-[#6BA0FF]/80" />
          </>
        )}

        {motif === 'auth' && (
          <>
            <rect x="148" y="68" width="104" height="76" rx="10" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="2" />
            <path d="M172 68V52C172 36.5 184.5 24 200 24C215.5 24 228 36.5 228 52V68" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="200" cy="100" r="9" className="fill-[#9A6B16] dark:fill-[#E5B95C]" />
            <path d="M200 109V124" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {motif === 'data' && (
          <>
            <ellipse cx="120" cy="60" rx="46" ry="15" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" />
            <path d="M74 60V120C74 128 94.6 135 120 135C145.4 135 166 128 166 120V60" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.8" />
            <path d="M74 90C74 98 94.6 105 120 105C145.4 105 166 98 166 90" className="stroke-[#9A6B16] dark:stroke-[#E5B95C]" strokeWidth="1.4" />
            <path d="M172 90H234" className="stroke-black/30 dark:stroke-white/30" strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="242" y="46" width="112" height="88" rx="10" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="1.8" />
            <path d="M262 72H334M262 92H318M262 112H328" className="stroke-[#1D4ED8] dark:stroke-[#6BA0FF]" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const visibleProjects = filterProjects(PROJECTS_DATA, selectedCategory);

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            04. Projects
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Selected engineering builds across AI/LLMs, MERN Stack, Machine Learning, Java &amp; Data Engineering.
          </p>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE6DC] dark:bg-[#11151E] overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#232A38] text-[#111318] dark:text-white shadow-sm'
                    : 'text-[#5A6070] dark:text-[#8E98A8] hover:text-[#111318] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="radiant-card flex flex-col justify-between rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-5"
          >
            <div>
              <ProjectVisual motif={project.motif} title={project.title} />

              <p className="mt-4 text-xs text-[#5A6070] dark:text-[#8E98A8]">
                {project.category} <span aria-hidden="true">·</span> {project.period}
              </p>

              <h3 className="mt-2 text-lg font-semibold leading-snug text-[#111318] dark:text-[#F4F5F7]">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                {project.summary}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5E2D9] dark:border-white/10 flex items-center justify-between gap-3">
              <span className="text-xs text-[#5A6070] dark:text-[#8E98A8] truncate">
                {project.technologies.slice(0, 3).join(' · ')}
              </span>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6B16] dark:text-[#E5B95C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
