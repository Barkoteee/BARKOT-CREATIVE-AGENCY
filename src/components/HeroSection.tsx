import { motion } from 'motion/react';
import { CLIENT_MARKS } from '../data/studioData';
import { KineticPillButton } from './MotionButton';

interface HeroSectionProps {
  onOpenInquiry: () => void;
  introReady?: boolean;
}

export default function HeroSection({
  onOpenInquiry,
  introReady = true,
}: HeroSectionProps) {
  const repeatedClients = [...CLIENT_MARKS, ...CLIENT_MARKS];

  return (
    <section
      id="top"
      className="relative min-h-screen min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 text-center pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-12 overflow-hidden bg-[#FAFAFA] dark:bg-[#090A0F] transition-colors duration-300"
    >
      {/* Signature radial dot-matrix grid */}
      <div className="absolute inset-0 z-0 pointer-events-none hero-dot-grid" />

      <div className="w-full max-w-[1640px] mx-auto relative z-10 flex flex-col items-center">
        <div className="w-full flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-[28px] sm:text-[42px] md:text-[56px] lg:text-[68px] font-bold tracking-tight mb-4 sm:mb-6 leading-[1.12] sm:leading-[1.1] text-[#111216] dark:text-white text-center max-w-5xl mx-auto"
          >
            We Build Brands{' '}
            <span className="relative inline-block text-[#DF2734]">
              People Remember.
              <motion.span
                initial={{ scaleX: 0 }}
                animate={introReady ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="origin-left absolute -bottom-1 sm:-bottom-1.5 left-0 right-0 h-[2.5px] sm:h-[3px] rounded-full bg-[#DF2734]/40"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto text-[14px] sm:text-[16px] md:text-[18px] font-normal mb-6 sm:mb-9 leading-relaxed text-center text-[#52525B] dark:text-zinc-400"
          >
            Barkot Studio | Creative Agency crafts distinctive brand identities, cohesive monthly social media systems, and custom-built websites—engineered for ambitious founders and growing brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-16 w-full sm:w-auto"
          >
            <KineticPillButton
              href="#work"
              variant="primary"
              className="w-full max-w-[270px] sm:max-w-none sm:w-auto pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2 justify-between sm:justify-center"
            >
              Explore Selected Work
            </KineticPillButton>

            <KineticPillButton
              onClick={onOpenInquiry}
              variant="outline"
              showArrow={false}
              className="w-full max-w-[270px] sm:max-w-none sm:w-auto px-5 py-2.5 sm:px-6 sm:py-3"
            >
              Book a Discovery Call
            </KineticPillButton>
          </motion.div>

          {/* Studio & Client Marquee Strip */}
          <div className="w-full mx-auto">
            <p className="text-center text-[10px] sm:text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 tracking-[0.14em] uppercase mb-4 sm:mb-6">
              Selected Collaborations &amp; Cultural Partners
            </p>
            <div className="relative w-full overflow-hidden py-1">
              <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[#FAFAFA] dark:from-[#090A0F] to-transparent pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[#FAFAFA] dark:from-[#090A0F] to-transparent pointer-events-none" />
              <div className="animate-marquee items-center gap-8 sm:gap-12">
                {repeatedClients.map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="flex items-center gap-2 sm:gap-2.5 shrink-0 px-1.5 sm:px-2 select-none"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#DF2734]/80 rounded-[2px] shrink-0" aria-hidden="true" />
                    <span className="text-[12.5px] sm:text-[14px] font-extrabold tracking-[0.06em] text-[#111216]/75 dark:text-zinc-200/80 whitespace-nowrap">
                      {client.name}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-medium text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
                      / {client.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
