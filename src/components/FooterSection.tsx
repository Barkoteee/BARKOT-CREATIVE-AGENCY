import { motion } from 'motion/react';
import { KineticPillButton } from './MotionButton';
import { navigateToSection } from '../utils/scrollToSection';

interface FooterSectionProps {
  onOpenInquiry: () => void;
}

export default function FooterSection({ onOpenInquiry }: FooterSectionProps) {
  return (
    <footer className="pt-12 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] dark:bg-[#090A0F] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-[1640px] mx-auto">
        {/* Centered Pre-Footer Call to Action */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-20">
          <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111216] dark:text-white leading-[1.12] tracking-tight">
              Ready to sharpen your visual identity?
            </h2>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-400 dark:text-zinc-500 leading-[1.12] tracking-tight">
              Let&apos;s craft a brand system that endures.
            </p>
          </div>
          <p className="text-[#52525B] dark:text-zinc-400 font-normal text-[14px] sm:text-[15px] md:text-[16px] mb-7 sm:mb-9 max-w-[520px] mx-auto leading-relaxed">
            Currently booking brand identity systems, monthly social media retainers, and custom website development.
          </p>
          <div className="flex justify-center">
            <KineticPillButton
              onClick={onOpenInquiry}
              variant="primary"
              className="pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2"
            >
              Start a Project
            </KineticPillButton>
          </div>
        </div>

        {/* Clean Structural Footer Links */}
        <div className="pt-8 sm:pt-10 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-5 space-y-2.5 sm:space-y-3">
            <a
              href="#top"
              onClick={(e) => navigateToSection(e, '#top')}
              className="inline-flex items-center gap-2 sm:gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-[#111216] dark:text-white"
            >
              <img
                src="/assets/optimized/barkot-logo.webp"
                alt="Barkot Studio mark"
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg object-cover shrink-0 shadow-xs"
              />
              <span>Barkot Studio | Creative Agency</span>
            </a>
            <p className="text-[13px] sm:text-[14px] text-[#52525B] dark:text-zinc-400 max-w-sm leading-relaxed">
              Independent creative agency focused on memorable brand identities, monthly social media design, and custom website development.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Studio
            </h3>
            <ul className="space-y-2 text-sm font-medium text-[#27272A] dark:text-zinc-300">
              <li>
                <a
                  href="#work"
                  onClick={(e) => navigateToSection(e, '#work')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  Selected Work
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => navigateToSection(e, '#process')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => navigateToSection(e, '#services')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => navigateToSection(e, '#faq')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Connect
            </h3>
            <ul className="space-y-2 text-sm font-medium text-[#27272A] dark:text-zinc-300">
              <li>
                <a
                  href="mailto:barkotteketel943@gmail.com"
                  className="hover:text-[#DF2734] transition-colors"
                >
                  barkotteketel943@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => navigateToSection(e, '#about')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  onClick={(e) => navigateToSection(e, '#philosophy')}
                  className="hover:text-[#DF2734] transition-colors"
                >
                  Design Philosophy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-5 text-xs text-zinc-500 dark:text-zinc-500">
          <p>© 2026 Barkot Studio | Creative Agency. All rights reserved.</p>

          {/* Animated Social Icon Links */}
          <div className="flex items-center gap-3" aria-label="Social media links">
            <motion.a
              href="https://t.me/BarkotR"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              title="Telegram (@BarkotR)"
              whileHover={{ y: -4, scale: 1.12, rotate: -6 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-[#141722] border border-black/10 dark:border-white/15 text-[#111216] dark:text-white flex items-center justify-center shadow-xs hover:bg-[#DF2734] hover:border-[#DF2734] hover:text-white dark:hover:bg-[#DF2734] dark:hover:border-[#DF2734] hover:shadow-[0_10px_24px_-6px_rgba(223,39,52,0.55)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M21.2 4.4L2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-.3 4.9c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.7z"
                  fill="currentColor"
                />
              </svg>
            </motion.a>

            <motion.a
              href="https://www.tiktok.com/@barkoteee?_r=1&_t=ZS-9BxFAw3lKkQ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok (@barkoteee)"
              whileHover={{ y: -4, scale: 1.12, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-[#141722] border border-black/10 dark:border-white/15 text-[#111216] dark:text-white flex items-center justify-center shadow-xs hover:bg-[#DF2734] hover:border-[#DF2734] hover:text-white dark:hover:bg-[#DF2734] dark:hover:border-[#DF2734] hover:shadow-[0_10px_24px_-6px_rgba(223,39,52,0.55)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.8a4.84 4.84 0 0 1-1-.11z"
                  fill="currentColor"
                />
              </svg>
            </motion.a>
          </div>

          <p className="font-mono tabular-nums text-[11px] sm:text-xs">Brand Identity · Social Media · Website Dev</p>
        </div>
      </div>
    </footer>
  );
}
