import { ArrowDownRight, ArrowUpRight, Download, Moon, RotateCcw, Sun } from 'lucide-react';
import { INTRO_TECH_STACK, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';
import { HeroCrystal3D } from './three/HeroCrystal3D';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onReplayIntro: () => void;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({
  isDark,
  onToggleTheme,
  onReplayIntro,
  onNavigate,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E5DFCF] dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-7 lg:pt-10 lg:pb-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#9A6B16] dark:text-[#F2CA6B] mb-4">
              {PROFILE.displayRole} · {PROFILE.location}
            </p>

            <h1 className="text-[clamp(2.15rem,3.95vw,3.55rem)] font-bold tracking-tight leading-[1.1] text-[#111318] dark:text-[#F4F5F7]">
              Passionate about{' '}
              <span className="radiant-text sm:whitespace-nowrap">technology and AI</span> — building
              what comes next.
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4E5566] dark:text-[#B4BED0]">
              I’m Saurav Naik, a Jr. Associate at Synechron supporting Mizuho UK’s Oracle EBS R12
              Financials modules while exploring Agentic AI, Large Language Models, MERN full-stack
              systems, and Java &amp; Spring Boot architectures.
            </p>

            <div className="mt-7 flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111318] hover:bg-[#262B36] dark:bg-gradient-to-r dark:from-[#E5B95C] dark:to-[#F3D17A] dark:hover:brightness-105 px-4 sm:px-6 py-3 text-sm font-semibold text-white dark:text-[#090B10] shadow-[0_8px_24px_-6px_rgba(229,185,92,0.38)] transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4CEBD] dark:border-white/15 bg-white/90 dark:bg-[#11151E]/90 px-4 sm:px-5 py-3 text-sm font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCrystal3D isDark={isDark} />
          </div>
        </div>

        {/* Full-width 4-column Highlights Strip */}
        <div className="mt-8 pt-6 border-t border-[#E5DFCF] dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROFILE.highlights.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">{item.label}</p>
              <p className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[#111318] dark:text-[#F4F5F7]">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[#5A6070] dark:text-[#98A4B8]">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Workspace Controls & Quick Profile Links */}
        <div className="mt-6 pt-5 border-t border-[#E5DFCF] dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4E5566] dark:text-[#A4AEBF]">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Medium Blog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4CEBD] dark:border-white/15 bg-white/90 dark:bg-[#11151E]/90 px-3 py-2 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4CEBD] dark:border-white/15 bg-white/90 dark:bg-[#11151E]/90 px-3 py-2 text-xs font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </div>

      {/* Radiant Flowing Tech Stack Ribbon */}
      <div
        aria-label="Core languages and technology stack ribbon"
        className="tech-marquee-wrapper relative overflow-hidden border-t border-[#E5DFCF]/80 dark:border-white/8 bg-[#EFECE3]/65 dark:bg-[#0B0F1A]/75 py-3.5"
      >
        <div className="tech-marquee-track font-mono text-xs tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6 shrink-0" aria-hidden={dup === 1}>
              {INTRO_TECH_STACK.map((tech) => (
                <span
                  key={`${dup}-${tech.label}`}
                  className={`whitespace-nowrap ${
                    tech.group === 'language'
                      ? 'text-[#8A5B0C] dark:text-[#F3CA6C] font-semibold'
                      : tech.group === 'ai'
                      ? 'text-[#1D4ED8] dark:text-[#84B6FF] font-semibold'
                      : tech.group === 'data'
                      ? 'text-[#0F766E] dark:text-[#6EE7D0] font-medium'
                      : 'text-[#3D4352] dark:text-[#CBD4E5] font-medium'
                  }`}
                >
                  {tech.label}
                  <span className="ml-6 text-[#B7AC93] dark:text-white/25" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
