import { motion } from 'motion/react';
import { ArrowUpRight, Send } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/studioData';
import { KineticPillButton } from './MotionButton';

interface AboutSectionProps {
  onOpenInquiry: () => void;
}

export default function AboutSection({ onOpenInquiry }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] dark:bg-[#090A0F] border-b border-black/[0.04] dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Founder Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-[480px] mx-auto lg:max-w-none aspect-[4/5] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#140507] border border-black/[0.08] dark:border-white/10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)] dark:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.75)]">
              <img
                src={FOUNDER_PROFILE.portraitUrl}
                srcSet={`${FOUNDER_PROFILE.portraitUrl} 800w, ${FOUNDER_PROFILE.portraitHiResUrl} 1200w`}
                sizes="(max-width: 1024px) 92vw, 40vw"
                alt={FOUNDER_PROFILE.portraitAlt}
                width={800}
                height={1001}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />

              {/* Subtle Editorial Bottom Caption */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-zinc-300 mt-0.5">
                    {FOUNDER_PROFILE.role}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-zinc-300 whitespace-nowrap shrink-0">
                  {FOUNDER_PROFILE.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Story, Principles & Direct CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 text-xs sm:text-[13px] font-semibold tracking-tight uppercase">
                <span
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#DF2734] rounded-[2px] shrink-0"
                  aria-hidden="true"
                />
                <span>{FOUNDER_PROFILE.kicker}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-[38px] lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#111216] dark:text-white text-balance">
                {FOUNDER_PROFILE.headline}{' '}
                <span className="text-[#DF2734]">{FOUNDER_PROFILE.headlineAccent}</span>
              </h2>
            </div>

            <div className="space-y-4 text-[14.5px] sm:text-[16px] text-[#3F3F46] dark:text-zinc-300 leading-relaxed max-w-2xl">
              <p>{FOUNDER_PROFILE.bioPrimary}</p>
              <p className="text-[#52525B] dark:text-zinc-400">
                {FOUNDER_PROFILE.bioSecondary}
              </p>
            </div>

            {/* Structured Studio Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
              {FOUNDER_PROFILE.highlights.map((item) => (
                <div key={item.label} className="pt-3 sm:pt-4 space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DF2734]">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-[15px] font-bold text-[#111216] dark:text-white tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <KineticPillButton
                onClick={onOpenInquiry}
                variant="primary"
                className="pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2"
              >
                Work With Me
              </KineticPillButton>

              <a
                href="https://t.me/BarkotR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full border border-black/10 dark:border-white/15 bg-white dark:bg-[#141722] text-xs sm:text-sm font-semibold text-[#111216] dark:text-white hover:border-[#DF2734]/60 hover:text-[#DF2734] dark:hover:border-[#DF2734]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
              >
                <Send className="w-3.5 h-3.5 text-[#DF2734]" aria-hidden="true" />
                <span>Message @BarkotR</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
