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
      className="py-16 sm:py-22 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] dark:bg-[#090A0F] border-b border-black/[0.04] dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Creative Sculptural Founder Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative max-w-[440px] mx-auto lg:mx-0 lg:ml-auto">
              {/* Ambient Crimson Rim Aura Behind Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(223,39,52,0.28)_0%,rgba(223,39,52,0.06)_50%,transparent_72%)] blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Offset Tilted Architectural Wireframe Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 -rotate-2 rounded-tl-[88px] sm:rounded-tl-[124px] rounded-tr-[24px] rounded-br-[88px] sm:rounded-br-[124px] rounded-bl-[24px] border border-[#DF2734]/45 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:translate-x-2 group-hover:translate-y-2"
              />

              {/* Subtle Vertical Editorial Studio Label on Left Spine */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -left-8 top-24 bottom-24 items-center justify-center pointer-events-none"
              >
                <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-zinc-400 dark:text-zinc-500 [writing-mode:vertical-rl] rotate-180 select-none">
                  CREATIVE DIRECTION · {FOUNDER_PROFILE.name.toUpperCase()}
                </span>
              </div>

              {/* Rotating Editorial Seal Overlapping Upper-Right Corner */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -top-5 -right-4 sm:-top-6 sm:-right-6 z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#111216] dark:text-white"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="founder-seal-circle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    className="fill-[#FAFAFA]/90 dark:fill-[#0E1017]/90 stroke-[#DF2734]/40"
                    strokeWidth="1"
                  />
                  <text className="fill-current text-[8.4px] font-mono font-semibold uppercase tracking-[0.19em]">
                    <textPath href="#founder-seal-circle" startOffset="0%">
                      BARKOT STUDIO · CREATIVE DIRECTOR ·
                    </textPath>
                  </text>
                  <circle cx="50" cy="50" r="4.5" fill="#DF2734" />
                </svg>
              </motion.div>

              {/* Sculptural Asymmetric Arch Portrait Frame */}
              <div className="relative aspect-[4/5] rounded-tl-[88px] sm:rounded-tl-[124px] rounded-tr-[24px] rounded-br-[88px] sm:rounded-br-[124px] rounded-bl-[24px] overflow-hidden bg-[#140507] border border-black/[0.1] dark:border-white/15 shadow-[0_28px_65px_-24px_rgba(0,0,0,0.3)] dark:shadow-[0_32px_70px_-24px_rgba(0,0,0,0.8)]">
                <img
                  src={FOUNDER_PROFILE.portraitUrl}
                  srcSet={`${FOUNDER_PROFILE.portraitUrl} 800w, ${FOUNDER_PROFILE.portraitHiResUrl} 1200w`}
                  sizes="(max-width: 1024px) 92vw, 440px"
                  alt={FOUNDER_PROFILE.portraitAlt}
                  width={800}
                  height={1001}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />

                {/* Subtle Editorial Hairline Frame & Bottom Atmospheric Gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-tl-[76px] sm:rounded-tl-[112px] rounded-tr-[16px] rounded-br-[76px] sm:rounded-br-[112px] rounded-bl-[16px] border border-white/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#090203] via-[#090203]/55 to-transparent pointer-events-none"
                />

                {/* Monumental Overlapping Editorial Name Lockup */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FF4A56] font-semibold mb-1">
                      {FOUNDER_PROFILE.location}
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] leading-none">
                      {FOUNDER_PROFILE.name}
                    </p>
                    <p className="font-artsy italic text-lg sm:text-xl text-zinc-200 mt-1 leading-tight">
                      {FOUNDER_PROFILE.role}
                    </p>
                  </div>
                </div>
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
                <span className="font-artsy italic font-normal text-[1.12em] text-[#DF2734]">
                  {FOUNDER_PROFILE.headlineAccent}
                </span>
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
