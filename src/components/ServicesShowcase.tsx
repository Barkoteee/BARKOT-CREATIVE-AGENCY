import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, Globe, LayoutGrid, Sparkles } from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/studioData';
import { KineticPillButton } from './MotionButton';

interface ServicesShowcaseProps {
  onOpenInquiry: (preset?: string) => void;
}

const SERVICE_ICONS = [Sparkles, LayoutGrid, Globe];
const DIAL_RADIUS = 98;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

interface DesktopCapabilityCardProps {
  service: ServiceItem;
  index: number;
  isActive: boolean;
  smoothPhase: MotionValue<number>;
  onOpenInquiry: (preset?: string) => void;
}

function DesktopCapabilityCard({
  service,
  index,
  isActive,
  smoothPhase,
  onOpenInquiry,
}: DesktopCapabilityCardProps) {
  const Icon = SERVICE_ICONS[index] ?? Sparkles;
  const center = index * 0.5;

  // Continuous GPU-composited glide across the centered card stage
  const y = useTransform(smoothPhase, [center - 0.5, center, center + 0.5], [150, 0, -150]);
  const opacity = useTransform(
    smoothPhase,
    [center - 0.42, center - 0.14, center, center + 0.14, center + 0.42],
    [0, 0.85, 1, 0.85, 0]
  );
  const scale = useTransform(smoothPhase, [center - 0.5, center, center + 0.5], [0.94, 1, 0.94]);

  return (
    <motion.article
      style={{ y, opacity, scale, willChange: 'transform, opacity' }}
      aria-hidden={!isActive}
      className={`col-start-1 row-start-1 w-full rounded-[24px] xl:rounded-[30px] bg-white dark:bg-[#11131C] border border-black/[0.07] dark:border-white/[0.09] p-5 xl:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.12)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)] ${
        isActive ? 'z-20 pointer-events-auto' : 'z-10 pointer-events-none'
      }`}
    >
      <div className="space-y-3.5 xl:space-y-4">
        {/* Icon + Index Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#DF2734] text-white shadow-[0_12px_28px_-8px_rgba(223,39,52,0.5)] flex items-center justify-center">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
            <span className="text-[#DF2734] font-bold">{service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.timeline}</span>
          </div>
        </div>

        {/* Title & Summary */}
        <div className="space-y-2">
          <h3 className="text-2xl xl:text-[28px] font-bold text-[#111216] dark:text-white tracking-tight leading-snug">
            {service.title}.
          </h3>
          <p className="text-[14px] xl:text-[15px] text-[#52525B] dark:text-zinc-400 leading-relaxed max-w-2xl">
            {service.summary}
          </p>
        </div>

        {/* Clean Typographic Bullet Deliverables */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#27272A] dark:text-zinc-200"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#DF2734] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Footer Deliverable Format + Direct Action */}
        <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Output: {service.format}
          </span>

          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            onClick={() => onOpenInquiry(service.title)}
            className="group inline-flex items-center gap-1.5 text-[13px] font-bold text-[#111216] dark:text-white hover:text-[#DF2734] dark:hover:text-[#DF2734] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DF2734] rounded-sm"
          >
            <span>Start with {service.title.split(' ')[0]}</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesShowcase({ onOpenInquiry }: ServicesShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop pinned runway scroll progress (0 -> 1 across sectionRef)
  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Mobile natural scroll progress
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileTrackRef,
    offset: ['start 65%', 'end 60%'],
  });

  // Top & bottom dwell plateaus so 01 enters cleanly and 03 settles completely before unpinning
  const desktopPhase = useTransform(
    scrollYProgress,
    [0, 0.08, 0.5, 0.86, 1],
    [0, 0, 0.5, 1, 1]
  );

  const smoothDesktopPhase = useSpring(desktopPhase, {
    stiffness: 260,
    damping: 32,
    mass: 0.3,
    restDelta: 0.0005,
  });

  const smoothMobilePhase = useSpring(mobileProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.3,
    restDelta: 0.0005,
  });

  // Circular ring fills 1/3 -> 2/3 -> 3/3 cleanly
  const desktopDashOffset = useTransform(
    smoothDesktopPhase,
    [0, 1],
    [DIAL_CIRCUMFERENCE * (2 / 3), 0]
  );

  const mobileDashOffset = useTransform(
    smoothMobilePhase,
    [0, 1],
    [DIAL_CIRCUMFERENCE * (2 / 3), 0]
  );

  useMotionValueEvent(smoothDesktopPhase, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const nextIdx = latest < 0.25 ? 0 : latest < 0.75 ? 1 : 2;
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  useMotionValueEvent(scrollY, 'change', () => {
    if (typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const focalY = window.innerHeight * 0.44;
    let closestIdx = 0;
    let closestDist = Infinity;

    mobileItemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = (rect.top + rect.bottom) / 2;
      const dist = Math.abs(center - focalY);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  });

  const scrollToService = (idx: number) => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const runway = Math.max(0, sectionRef.current.offsetHeight - window.innerHeight);
      const stops = [0.02, 0.5, 0.9];
      window.scrollTo({
        top: sectionTop + runway * (stops[idx] ?? 0),
        behavior: 'smooth',
      });
      return;
    }

    setActiveIndex(idx);
    const el = mobileItemRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + rect.top - 100),
      behavior: 'smooth',
    });
  };

  const activeService = SERVICES_LIST[activeIndex] ?? SERVICES_LIST[0];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="w-full lg:h-[280vh] relative z-10 bg-[#FAFAFA] dark:bg-[#090A0F] transition-colors duration-300"
    >
      {/* Pinned Desktop Stage + Clean Mobile Flow */}
      <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:flex lg:flex-col lg:pt-[84px] lg:pb-8 py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1640px] mx-auto w-full lg:flex-1 lg:min-h-0 lg:flex lg:flex-col">
          {/* Top Section Header */}
          <div className="shrink-0 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5 mb-8 lg:mb-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div className="space-y-1 sm:space-y-1.5">
              <div className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-[13px] font-semibold text-[#111216] dark:text-zinc-200">
                <span
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#DF2734] rounded-[2px]"
                  aria-hidden="true"
                />
                <span>Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[38px] font-bold text-[#111216] dark:text-white leading-[1.12] tracking-tight text-balance">
                Everything you need.{' '}
                <span className="text-[#111216]/45 dark:text-zinc-500">
                  Crafted across brand, social, and web.
                </span>
              </h2>
            </div>

            <KineticPillButton
              onClick={() => onOpenInquiry(activeService.title)}
              variant="surface"
              className="self-start md:self-auto shrink-0 pl-4 pr-1.5 py-1.5 sm:pl-6 sm:pr-2 sm:py-2"
            >
              Discuss a Brief
            </KineticPillButton>
          </div>

          {/* DESKTOP STAGE (lg+): Centered Card Deck + All-3 Interactive Index + Crimson Dial */}
          <div className="hidden lg:grid lg:flex-1 lg:min-h-0 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left Column: Circular Dial + All 3 Services Navigation Index */}
            <div className="lg:col-span-5 flex flex-col xl:flex-row items-start xl:items-center gap-6 xl:gap-7">
              {/* Circular Scroll Progress Dial */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative w-40 h-40 xl:w-48 xl:h-48 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full bg-[#DF2734]/12 dark:bg-[#DF2734]/20 blur-2xl"
                  />

                  <div className="absolute inset-2 rounded-full bg-white/85 dark:bg-[#11131C]/90 backdrop-blur-md border border-black/[0.04] dark:border-white/[0.06] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]" />

                  <svg
                    viewBox="0 0 220 220"
                    className="relative z-10 w-full h-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      className="text-zinc-200/80 dark:text-white/10"
                    />
                    <motion.circle
                      cx="110"
                      cy="110"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke="#DF2734"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={DIAL_CIRCUMFERENCE}
                      style={{ strokeDashoffset: desktopDashOffset }}
                      className="drop-shadow-[0_0_8px_rgba(223,39,52,0.5)]"
                    />
                  </svg>

                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500 mb-1">
                      Service
                    </span>

                    <div className="flex items-baseline justify-center gap-1 tabular-nums">
                      <motion.span
                        key={activeIndex}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16 }}
                        className="text-3xl xl:text-4xl font-extrabold tracking-tight text-[#111216] dark:text-white leading-none"
                      >
                        0{activeIndex + 1}
                      </motion.span>
                      <span className="text-base xl:text-lg font-bold text-zinc-400 dark:text-zinc-500">
                        / 0{SERVICES_LIST.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* All 3 Services Live Index List (Always Visible & Clickable) */}
              <div
                className="w-full flex-1 min-w-0 space-y-2"
                role="tablist"
                aria-label="Capabilities index"
              >
                {SERVICES_LIST.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => scrollToService(idx)}
                      className={`group relative w-full text-left px-4 py-3 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734] ${
                        isActive
                          ? 'bg-white dark:bg-[#11131C] border-[#DF2734]/35 dark:border-[#DF2734]/45 shadow-[0_12px_30px_-14px_rgba(223,39,52,0.28)]'
                          : 'bg-transparent border-transparent hover:bg-black/[0.025] dark:hover:bg-white/[0.03] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                              isActive ? 'text-[#DF2734]' : 'text-zinc-400 dark:text-zinc-500'
                            }`}
                          >
                            {service.index}
                          </span>
                          <span
                            className={`text-sm font-bold truncate ${
                              isActive
                                ? 'text-[#111216] dark:text-white'
                                : 'text-[#3F3F46] dark:text-zinc-300'
                            }`}
                          >
                            {service.title}
                          </span>
                        </div>

                        <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                          {service.timeline}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Centered Scroll-Driven Capability Card Deck */}
            <div className="lg:col-span-7 flex items-center justify-center relative">
              <div className="relative w-full max-w-2xl grid grid-cols-1 items-center">
                {SERVICES_LIST.map((service, idx) => (
                  <DesktopCapabilityCard
                    key={service.id}
                    service={service}
                    index={idx}
                    isActive={idx === activeIndex}
                    smoothPhase={smoothDesktopPhase}
                    onOpenInquiry={onOpenInquiry}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET STACKED VIEW (< 1024px): Full Visibility with Zero Clipping */}
          <div className="lg:hidden space-y-8">
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[#DF2734]/12 dark:bg-[#DF2734]/20 blur-2xl"
                />
                <div className="absolute inset-2 rounded-full bg-white/85 dark:bg-[#11131C]/90 backdrop-blur-md border border-black/[0.04] dark:border-white/[0.06] shadow-lg" />
                <svg
                  viewBox="0 0 220 220"
                  className="relative z-10 w-full h-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r={DIAL_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-zinc-200/80 dark:text-white/10"
                  />
                  <motion.circle
                    cx="110"
                    cy="110"
                    r={DIAL_RADIUS}
                    fill="none"
                    stroke="#DF2734"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={DIAL_CIRCUMFERENCE}
                    style={{ strokeDashoffset: mobileDashOffset }}
                  />
                </svg>

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
                  <span className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500 mb-0.5">
                    Service
                  </span>
                  <div className="flex items-baseline justify-center gap-1 tabular-nums">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111216] dark:text-white leading-none">
                      0{activeIndex + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-zinc-400 dark:text-zinc-500">
                      / 0{SERVICES_LIST.length}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-xs sm:text-[13px] font-semibold text-[#DF2734] text-center">
                {activeService.title}
              </p>

              <div className="mt-2 inline-flex items-center gap-1.5 p-1 rounded-full bg-white dark:bg-[#11131C] border border-black/[0.06] dark:border-white/[0.08] shadow-xs">
                {SERVICES_LIST.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => scrollToService(idx)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold tabular-nums transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#DF2734] text-white shadow-xs'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {service.index}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={mobileTrackRef} className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
              {SERVICES_LIST.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx] ?? Sparkles;
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={service.id}
                    ref={(el) => {
                      mobileItemRefs.current[idx] = el;
                    }}
                    className="py-6 sm:py-7 first:pt-2 last:pb-2"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#DF2734] text-white shadow-[0_12px_28px_-8px_rgba(223,39,52,0.5)]'
                              : 'bg-white dark:bg-[#141722] border border-black/[0.06] dark:border-white/[0.08] text-[#111216] dark:text-zinc-300'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                          <span className={isActive ? 'text-[#DF2734] font-bold' : ''}>
                            {service.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.timeline}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#111216] dark:text-white tracking-tight leading-snug">
                          {service.title}.
                        </h3>
                        <p className="text-[13.5px] sm:text-[14.5px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                          {service.summary}
                        </p>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-0.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[13px] font-medium text-[#27272A] dark:text-zinc-200"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#DF2734] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          Output: {service.format}
                        </span>

                        <button
                          type="button"
                          onClick={() => onOpenInquiry(service.title)}
                          className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#111216] dark:text-white hover:text-[#DF2734] transition-colors cursor-pointer"
                        >
                          <span>Start with {service.title.split(' ')[0]}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
