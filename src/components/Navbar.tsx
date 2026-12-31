import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, SECTION_LINKS } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenChat: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ isDark, onToggleTheme, onOpenChat, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setScrollProgress(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionEls = SECTION_LINKS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const el of sectionEls) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFCF]/90 dark:border-white/10 bg-[#F7F5EF]/88 dark:bg-[#07090F]/86 backdrop-blur-xl">
      {/* Row 1: Brand wordmark + quiet role line + Theme + Ask AI */}
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 lg:px-10 h-14">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          style={{ fontFamily: 'var(--font-display)' }}
          className="inline-flex items-center gap-3 text-lg font-semibold tracking-[0.12em] text-[#111318] dark:text-[#F4F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B16] dark:focus-visible:outline-[#E5B95C]"
        >
          <img
            src={PROFILE.avatarPath}
            alt=""
            className="w-8 h-8 rounded-full object-cover object-[59%_22%] border border-[#9A6B16]/50 dark:border-[#E5B95C]/60 shadow-[0_0_12px_rgba(229,185,92,0.22)] shrink-0"
          />
          <span>{PROFILE.fullName}</span>
        </a>

        <p className="hidden lg:block text-xs font-medium text-[#5A6070] dark:text-[#98A4B8] truncate">
          {PROFILE.displayRole} · {PROFILE.location}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DBD4C3] dark:border-white/15 bg-white/80 dark:bg-[#11151E]/85 text-[#111318] dark:text-[#E5B95C] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenChat}
            className="rounded-lg bg-[#9A6B16] hover:bg-[#825911] dark:bg-gradient-to-r dark:from-[#E5B95C] dark:to-[#F3D17A] dark:hover:brightness-105 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-[#090B10] shadow-[0_4px_18px_rgba(229,185,92,0.24)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B95C]"
          >
            Ask AI
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E2D9] dark:border-white/15 text-[#111318] dark:text-[#F4F5F7] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Row 2: All 14 portfolio sections directly inside the sticky header */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:block border-t border-[#E5DFCF]/70 dark:border-white/8"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-10 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {SECTION_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 ${
                  isActive
                    ? 'text-[#9A6B16] dark:text-[#F4CB6C] font-semibold'
                    : 'text-[#4E5566] dark:text-[#A4AEBF] hover:text-[#111318] dark:hover:text-white'
                }`}
              >
                {link.id === 'machine-learning' ? 'ML' : link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#9A6B16] via-[#D8A53E] to-[#1D4ED8] dark:from-[#E5B95C] dark:via-[#FFF0BE] dark:to-[#6FA8FF]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Radiant scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#9A6B16] via-[#E5B95C] to-[#2563EB] dark:from-[#E5B95C] dark:via-[#FFF2C6] dark:to-[#6FA8FF] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile full-section navigation menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections navigation"
          className="md:hidden border-t border-[#E5E2D9] dark:border-white/10 bg-[#F7F5EF] dark:bg-[#0B0E15] px-6 py-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {SECTION_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#9A6B16]/12 dark:bg-[#E5B95C]/15 text-[#9A6B16] dark:text-[#F4CB6C]'
                      : 'text-[#3D4352] dark:text-[#C9CFD9] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#111318] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
