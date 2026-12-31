import { ArrowUpRight } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA, PROFILE } from '../data/portfolioData';

export function CareerSections() {
  return (
    <>
      {/* 01. About */}
      <section id="about" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
                01. About
              </h2>
              <p className="mt-3 text-sm text-[#5A6070] dark:text-[#8E98A8]">
                Objective, passion for AI, and background.
              </p>
            </div>

            <figure className="max-w-xs">
              <div className="overflow-hidden rounded-2xl border border-[#DFD7C3] dark:border-[#E5B95C]/25 bg-white dark:bg-[#11151E] shadow-[0_14px_38px_-20px_rgba(154,107,22,0.28)] dark:shadow-[0_16px_42px_-20px_rgba(229,185,92,0.24)]">
                <img
                  src={PROFILE.avatarPath}
                  alt="Saurav Naik at his desk at work"
                  className="w-full aspect-[4/5] object-cover object-[58%_22%]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#5A6070] dark:text-[#8E98A8]">
                <span className="font-semibold text-[#111318] dark:text-[#F4F5F7]">
                  {PROFILE.fullName}
                </span>{' '}
                · {PROFILE.displayRole}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#111318] dark:text-[#F4F5F7]">
              {PROFILE.objective}
            </p>
            <p className="text-base leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
              {PROFILE.aboutExtended}
            </p>

            <div className="radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/90 dark:bg-[#11151E]/90 p-6">
              <h3 className="text-sm font-semibold tracking-wide text-[#9A6B16] dark:text-[#F2CA6B]">
                About AI &amp; What Drives Me
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3D4352] dark:text-[#C9CFD9]">
                {PROFILE.aboutAi}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E5E2D9] dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Current Role</p>
                <p className="mt-1 font-semibold text-[#111318] dark:text-[#F4F5F7]">
                  Jr. Associate, Synechron
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Based In</p>
                <p className="mt-1 font-semibold text-[#111318] dark:text-[#F4F5F7]">
                  {PROFILE.location}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Connect</p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-semibold text-[#1D4ED8] dark:text-[#6BA0FF] hover:underline"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Education */}
      <section id="education" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              02. Education
            </h2>
            <p className="mt-3 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Academic record and foundational achievements.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E2D9] dark:divide-white/10">
            {EDUCATION_DATA.map((edu) => (
              <article key={edu.id} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#111318] dark:text-[#F4F5F7]">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#9A6B16] dark:text-[#E5B95C] whitespace-nowrap shrink-0">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#5A6070] dark:text-[#8E98A8]">
                  {edu.institution} <span aria-hidden="true">·</span> {edu.boardOrLocation}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#4E5566] dark:text-[#AEB7C7] leading-relaxed">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-[#9A6B16] dark:text-[#E5B95C] select-none" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              03. Experience
            </h2>
            <p className="mt-3 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Enterprise financial systems and applied LLM engineering.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {EXPERIENCE_DATA.map((exp) => (
              <article
                key={exp.id}
                className="radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/90 dark:bg-[#11151E]/90 p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-[#111318] dark:text-[#F4F5F7]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#9A6B16] dark:text-[#E5B95C]">
                      {exp.company} <span aria-hidden="true">·</span> {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs sm:text-sm tabular-nums text-[#5A6070] dark:text-[#8E98A8] whitespace-nowrap shrink-0">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                  {exp.domain}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#3D4352] dark:text-[#C9CFD9] leading-relaxed">
                  {exp.duties.map((duty) => (
                    <li key={duty} className="flex gap-3">
                      <span className="text-[#9A6B16] dark:text-[#E5B95C] select-none" aria-hidden="true">—</span>
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-5 border-t border-[#E5E2D9] dark:border-white/10 text-xs text-[#5A6070] dark:text-[#8E98A8] leading-relaxed">
                  {exp.technologies.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
