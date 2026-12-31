import { ArrowUpRight, Moon, RotateCcw, Sun } from 'lucide-react';
import { PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onReplayIntro: () => void;
  onOpenChat: () => void;
}

export function Footer({ isDark, onToggleTheme, onReplayIntro, onOpenChat }: FooterProps) {
  return (
    <footer className="border-t border-[#E5E2D9] dark:border-white/10 bg-[#EFECE5] dark:bg-[#07090E]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-base font-semibold tracking-[0.12em] text-[#111318] dark:text-[#F4F5F7]"
          >
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#5A6070] dark:text-[#8E98A8]">
            {PROFILE.location} <span aria-hidden="true">·</span> © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#4E5566] dark:text-[#A4AEBF]">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={PROFILE.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors"
          >
            <span>Medium</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#111318] dark:hover:text-white transition-colors"
          >
            Email
          </a>

          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111318] dark:hover:text-white transition-colors"
          >
            Resume PDF
          </a>

          <button
            type="button"
            onClick={onOpenChat}
            className="hover:text-[#111318] dark:hover:text-white transition-colors cursor-pointer"
          >
            AI Assistant
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Intro</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1 hover:text-[#111318] dark:hover:text-white transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
