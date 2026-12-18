import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { KineticPillButton } from './MotionButton';
import { navigateToSection } from '../utils/scrollToSection';

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
      <div className="max-w-[1640px] mx-auto pointer-events-auto">
        <div className="flex items-center justify-between gap-2 md:gap-8 bg-white/90 dark:bg-[#11131C]/90 backdrop-blur-md border border-black/[0.06] dark:border-white/10 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)] transition-colors duration-300">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            onClick={(e) => navigateToSection(e, '#top')}
            className="flex items-center gap-2 sm:gap-2.5 text-[14px] sm:text-[17px] font-extrabold tracking-tight text-[#111216] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DF2734] rounded-full"
          >
            <img
              src="/assets/optimized/barkot-logo.webp"
              alt="Barkot Studio mark"
              width={28}
              height={28}
              decoding="sync"
              fetchPriority="high"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg object-cover shrink-0 shadow-xs"
            />
            <span>Barkot Studio</span>
          </a>

          {/* Zone 2: Clean single-line typography navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => navigateToSection(e, link.href)}
                className="relative py-1.5 text-sm font-semibold text-[#3F3F46] hover:text-[#111216] dark:text-zinc-300 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[1.5px] after:w-0 after:bg-[#DF2734] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DF2734] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action button (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex shrink-0">
              <KineticPillButton
                onClick={onOpenInquiry}
                variant="primary"
                className="pl-5 pr-1.5 py-1.5 text-sm"
              >
                Start a Project
              </KineticPillButton>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden h-8 w-10 sm:h-10 sm:w-12 rounded-full bg-[#0E1017] dark:bg-white flex flex-col items-center justify-center gap-[3.5px] sm:gap-[4px] px-2.5 sm:px-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
            >
              {mobileOpen ? (
                <X className="w-4 h-4 text-white dark:text-[#0E1017]" aria-hidden="true" />
              ) : (
                <>
                  <span className="h-[1.75px] bg-white dark:bg-[#0E1017] rounded-full w-4 sm:w-5" />
                  <span className="h-[1.75px] bg-white dark:bg-[#0E1017] rounded-full w-3 sm:w-3.5 self-end" />
                  <span className="h-[1.75px] bg-white dark:bg-[#0E1017] rounded-full w-4 sm:w-5" />
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2 bg-white dark:bg-[#11131C] border border-black/[0.06] dark:border-white/10 rounded-[22px] p-4 shadow-xl"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) =>
                      navigateToSection(e, link.href, () => setMobileOpen(false))
                    }
                    className="px-3 py-2.5 text-sm font-semibold text-[#111216] dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <KineticPillButton
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenInquiry();
                  }}
                  variant="primary"
                  className="mt-2.5 w-full justify-between px-4 py-2 text-xs"
                >
                  Start a Project
                </KineticPillButton>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
