import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophyCards from './components/PhilosophyCards';
import ProcessSection from './components/ProcessSection';
import ServicesShowcase from './components/ServicesShowcase';
import PortfolioGrid from './components/PortfolioGrid';
import AboutSection from './components/AboutSection';
import FaqSection from './components/FaqSection';
import FooterSection from './components/FooterSection';
import {
  ProjectCaseStudyModal,
  ProjectInquiryModal,
} from './components/Modals';
import IntroCurtain from './components/IntroCurtain';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryScope, setInquiryScope] = useState('Brand Identity & Systems');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 360;
    if (shouldShow !== showBackToTop) {
      setShowBackToTop(shouldShow);
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('barkot-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem('barkot-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Preload & pre-decode the 3 lightweight card WebPs while intro curtain plays
  useEffect(() => {
    PORTFOLIO_PROJECTS.forEach((project) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = project.image;
      img.decode?.().catch(() => undefined);
    });
  }, []);

  const handleOpenInquiry = (presetScope?: string) => {
    if (presetScope) {
      setInquiryScope(presetScope);
    }
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] dark:bg-[#090A0F] text-[#111216] dark:text-zinc-100 transition-colors duration-300">
      <IntroCurtain isVisible={showIntro} onFinish={() => setShowIntro(false)} />
      <Navbar onOpenInquiry={() => handleOpenInquiry('Brand Identity & Systems')} />

      <main>
        <HeroSection
          introReady={!showIntro}
          onOpenInquiry={() => handleOpenInquiry('Brand Identity & Systems')}
        />
        <PhilosophyCards />
        <ProcessSection />
        <ServicesShowcase onOpenInquiry={handleOpenInquiry} />
        <PortfolioGrid onSelectProject={setSelectedProject} />
        <AboutSection onOpenInquiry={() => handleOpenInquiry('Brand Identity & Systems')} />
        <FaqSection />
      </main>

      <FooterSection onOpenInquiry={() => handleOpenInquiry('Brand Identity & Systems')} />

      {/* Floating Back to Top + Light / Dark Mode Controls */}
      <div className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 sm:gap-2.5">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 12 }}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              title="Back to top"
              className="group h-9 px-3 sm:h-11 sm:px-4 rounded-full bg-[#0E1017] dark:bg-white text-white dark:text-[#0E1017] hover:bg-[#DF2734] dark:hover:bg-[#DF2734] dark:hover:text-white shadow-[0_12px_32px_-10px_rgba(0,0,0,0.3)] inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
            >
              <ArrowUp
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Top</span>
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="h-9 px-3 sm:h-11 sm:px-4 rounded-full bg-white/95 dark:bg-[#141722]/95 backdrop-blur-md border border-black/10 dark:border-white/15 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.2)] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.7)] inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-[#111216] dark:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-1.5 sm:gap-2"
              >
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DF2734]" aria-hidden="true" />
                <span>Light</span>
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-1.5 sm:gap-2"
              >
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DF2734]" aria-hidden="true" />
                <span>Dark</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={(category) => {
          setSelectedProject(null);
          const scopeMap: Record<string, string> = {
            'Brand Identity': 'Brand Identity & Systems',
            'Art Direction': 'Monthly Social Media Design',
            Packaging: 'Brand Identity & Systems',
          };
          handleOpenInquiry(scopeMap[category] ?? 'Brand Identity & Systems');
        }}
      />

      <ProjectInquiryModal
        isOpen={inquiryOpen}
        initialScope={inquiryScope}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
