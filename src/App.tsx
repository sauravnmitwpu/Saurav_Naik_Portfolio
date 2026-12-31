import { useEffect, useState } from 'react';
import { AiChatbotDrawer } from './components/AiChatbotDrawer';
import { CareerSections } from './components/CareerSections';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PersonalAndGamesSections } from './components/PersonalAndGamesSections';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsAndLearningSections } from './components/PublicationsAndLearningSections';
import { ResumeAndContactSections } from './components/ResumeAndContactSections';
import { SkillsAndMlSections } from './components/SkillsAndMlSections';
import { IntroGlitterStage } from './components/three/IntroGlitterStage';
import type { BlogArticle, ProjectItem } from './data/portfolioData';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem('sn-theme') !== 'light';
  } catch {
    return true;
  }
}

function getShouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [showIntro, setShowIntro] = useState<boolean>(() => !getShouldSkipIntro());
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sn-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors inside restricted iframes
    }
  }, [isDark]);

  useEffect(() => {
    document.body.dataset.state = showIntro ? 'intro' : 'portfolio';
  }, [showIntro]);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnterFromIntro = (sectionId?: string) => {
    setShowIntro(false);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    }
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  };

  return (
    <div className="relative min-h-screen bg-[#F7F5EF] text-[#111318] dark:bg-[#07090F] dark:text-[#F4F5F7] transition-colors duration-200 overflow-x-clip">
      {/* Radiant ambient atmospheric lighting backdrop */}
      {!showIntro && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 radiant-ambient"
        />
      )}

      {showIntro && (
        <IntroGlitterStage
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onEnter={handleEnterFromIntro}
        />
      )}

      {!showIntro && (
        <div className="relative z-10">
          <Navbar
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onOpenChat={() => setChatOpen(true)}
            onNavigate={handleNavigate}
          />

          <main>
            <HeroSection
              isDark={isDark}
              onToggleTheme={handleToggleTheme}
              onReplayIntro={handleReplayIntro}
              onNavigate={handleNavigate}
            />

            <CareerSections />

            <ProjectsSection onSelectProject={setSelectedProject} />

            <SkillsAndMlSections />

            <PublicationsAndLearningSections onSelectArticle={setSelectedArticle} />

            <PersonalAndGamesSections />

            <ResumeAndContactSections />
          </main>

          <Footer
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onReplayIntro={handleReplayIntro}
            onOpenChat={() => setChatOpen(true)}
          />

          <DetailModal
            project={selectedProject}
            article={selectedArticle}
            onClose={() => {
              setSelectedProject(null);
              setSelectedArticle(null);
            }}
          />

          <AiChatbotDrawer isOpen={chatOpen} onClose={() => setChatOpen(false)} />
        </div>
      )}
    </div>
  );
}
