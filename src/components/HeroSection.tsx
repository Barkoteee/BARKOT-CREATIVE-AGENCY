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
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 lg:pt-32 pb-4 sm:pb-6 overflow-hidden bg-[#0A0100] text-white"
    >
      {/* Full-Bleed Widened Walking Silhouette Artwork + Red & Black Editorial Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <img
          src="/assets/optimized/hero-walking-1600.webp"
          srcSet="/assets/optimized/hero-walking-960.webp 960w, /assets/optimized/hero-walking-1600.webp 1600w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          decoding="sync"
          fetchPriority="high"
          className="w-full h-full object-cover object-center brightness-110 contrast-105"
        />

        {/* Delicate outer perimeter vignette keeping the centered walking man & glowing halo vivid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_82%_72%_at_50%_48%,rgba(10,1,0,0.18)_0%,rgba(10,1,0,0.78)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0100]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 sm:h-36 bg-gradient-to-t from-[#0A0100] via-[#0A0100]/80 to-transparent"
        />
      </div>

      {/* Centered Artsy Editorial Stage */}
      <div className="w-full max-w-[1640px] mx-auto relative z-10 my-auto py-4 sm:py-6">
        <div className="flex flex-col items-center text-center mx-auto max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-[34px] sm:text-[50px] md:text-[62px] xl:text-[74px] font-extrabold tracking-[-0.03em] mb-4 sm:mb-5 leading-[1.04] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.72)]"
          >
            We Build Brands{' '}
            <span className="relative inline-block font-artsy italic font-normal tracking-normal text-[1.12em] text-[#FF4A56] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              People Remember.
              <motion.span
                initial={{ scaleX: 0 }}
                animate={introReady ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="origin-left absolute -bottom-0.5 sm:-bottom-1 left-0 right-0 h-[2px] sm:h-[2.5px] rounded-full bg-[#FF4A56]/70"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mx-auto text-[14.5px] sm:text-[17px] md:text-[18px] font-normal mb-7 sm:mb-9 leading-relaxed text-zinc-100/95 drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]"
          >
            Brand identities, monthly social systems, and custom websites for bold founders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <KineticPillButton
              href="#work"
              variant="surface"
              className="w-full max-w-[270px] sm:max-w-none sm:w-auto pl-5 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2 justify-between sm:justify-center !bg-white !text-[#0E1017] hover:!bg-zinc-100 !border-white/20 !shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)] [&>span:last-child]:!bg-[#0E1017]/10 [&>span:last-child]:!text-[#0E1017] group-hover:[&>span:last-child]:!bg-[#DF2734] group-hover:[&>span:last-child]:!text-white"
            >
              Explore Selected Work
            </KineticPillButton>

            <KineticPillButton
              onClick={onOpenInquiry}
              variant="outline"
              showArrow={false}
              className="w-full max-w-[270px] sm:max-w-none sm:w-auto px-5 py-2.5 sm:px-6 sm:py-3 !bg-black/45 backdrop-blur-md !text-white !border-white/25 hover:!bg-black/65 hover:!border-white/45"
            >
              Book a Discovery Call
            </KineticPillButton>
          </motion.div>
        </div>
      </div>

      {/* Lowered Studio & Client Marquee Strip pinned cleanly to the bottom edge */}
      <div className="w-full max-w-[1640px] mx-auto relative z-10 mt-auto pt-8 sm:pt-12">
        <p className="text-center text-[10px] sm:text-[11px] font-semibold text-zinc-400 tracking-[0.14em] uppercase mb-3 sm:mb-4">
          Selected Collaborations &amp; Cultural Partners
        </p>
        <div className="relative w-full overflow-hidden py-1">
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[#0A0100] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[#0A0100] to-transparent pointer-events-none" />
          <div className="animate-marquee items-center gap-8 sm:gap-12">
            {repeatedClients.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center gap-2 sm:gap-2.5 shrink-0 px-1.5 sm:px-2 select-none"
              >
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#DF2734] rounded-[2px] shrink-0" aria-hidden="true" />
                <span className="text-[12.5px] sm:text-[14px] font-extrabold tracking-[0.06em] text-zinc-100/90 whitespace-nowrap">
                  {client.name}
                </span>
                <span className="text-[10.5px] sm:text-[11px] font-medium text-zinc-400 whitespace-nowrap">
                  / {client.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
