import { useState } from 'react';
import {
  ML_STUDIES,
  SKILL_GROUPS,
  type SkillCategory,
} from '../data/portfolioData';
import { filterSkillGroups } from '../utils/portfolioLogic';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'AI & LLMs',
  'Java & Full-Stack',
  'Data & Oracle EBS',
  'DevOps & Design',
];

export function SkillsAndMlSections() {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('All');
  const [activeStudyId, setActiveStudyId] = useState<string>(ML_STUDIES[0].id);

  const visibleSkills = filterSkillGroups(SKILL_GROUPS, skillFilter);
  const activeStudy = ML_STUDIES.find((s) => s.id === activeStudyId) ?? ML_STUDIES[0];

  return (
    <>
      {/* 05. Technical Skills */}
      <section
        id="skills"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              05. Technical Skills
            </h2>
            <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Curated directly from professional work at Synechron, CDAC research, and academic projects.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE6DC] dark:bg-[#11151E] overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Filter technical skills"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = skillFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSkillFilter(category)}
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
          {visibleSkills.map((group) => (
            <div
              key={group.id}
              className="radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-6"
            >
              <p className="text-xs font-medium text-[#9A6B16] dark:text-[#E5B95C]">
                {group.category}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#111318] dark:text-[#F4F5F7]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8] leading-relaxed">
                {group.description}
              </p>
              <div className="mt-5 pt-4 border-t border-[#E5E2D9] dark:border-white/10 text-sm text-[#1F2430] dark:text-[#D5DBE6] leading-relaxed">
                {group.skills.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Machine Learning */}
      <section
        id="machine-learning"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            06. Machine Learning
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Explore empirical studies across computer vision, medical imaging, classical classifiers, and open-weight LLMs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Study Selector */}
          <div className="lg:col-span-5 divide-y divide-[#E5E2D9] dark:divide-white/10 border-y border-[#E5E2D9] dark:border-white/10">
            {ML_STUDIES.map((study) => {
              const active = study.id === activeStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveStudyId(study.id)}
                  className={`w-full text-left py-5 px-4 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFECE5] dark:bg-[#141925] text-[#111318] dark:text-white'
                      : 'hover:bg-black/3 dark:hover:bg-white/4 text-[#4E5566] dark:text-[#AEB7C7]'
                  }`}
                >
                  <p className="text-xs font-mono tabular-nums text-[#9A6B16] dark:text-[#E5B95C]">
                    {study.period}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#111318] dark:text-[#F4F5F7]">
                    {study.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5A6070] dark:text-[#8E98A8]">{study.domain}</p>
                </button>
              );
            })}
          </div>

          {/* Active Study Inspector */}
          <div className="lg:col-span-7 radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-6 sm:p-8">
            <p className="text-xs font-medium text-[#9A6B16] dark:text-[#E5B95C]">
              {activeStudy.domain} <span aria-hidden="true">·</span> {activeStudy.period}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              {activeStudy.title}
            </h3>

            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                  Models &amp; Architectures Evaluated
                </dt>
                <dd className="mt-1.5 text-base font-medium text-[#111318] dark:text-[#F4F5F7]">
                  {activeStudy.models.join(' · ')}
                </dd>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] dark:border-white/10">
                <dt className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                  Dataset &amp; Source Scope
                </dt>
                <dd className="mt-1.5 text-[#3D4352] dark:text-[#C9CFD9] leading-relaxed">
                  {activeStudy.dataset}
                </dd>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] dark:border-white/10">
                <dt className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                  Methodology
                </dt>
                <dd className="mt-1.5 text-[#3D4352] dark:text-[#C9CFD9] leading-relaxed">
                  {activeStudy.methodology}
                </dd>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9] dark:border-white/10">
                <dt className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                  Outcome
                </dt>
                <dd className="mt-1.5 font-medium text-[#111318] dark:text-[#F4F5F7] leading-relaxed">
                  {activeStudy.outcome}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
