import { motion } from 'motion/react';
import { Lock, Mail, MousePointer2, Send } from 'lucide-react';
import { PHILOSOPHY_CARDS, type PhilosophyCardItem } from '../data/studioData';

function SplitHeading({
  title,
  accentClass,
  isDarkCard,
}: {
  title: string;
  accentClass: string;
  isDarkCard: boolean;
}) {
  const words = title.split(' ');
  const firstLine = words.slice(0, -1).join(' ');
  const lastWord = words[words.length - 1];

  return (
    <h3 className="text-[22px] sm:text-[26px] md:text-[28px] font-bold tracking-tight leading-[1.08] mb-2.5 sm:mb-3">
      <span className={`block ${isDarkCard ? 'text-white' : 'text-[#111216]'}`}>{firstLine}</span>
      <span className={`block ${accentClass}`}>{lastWord}</span>
    </h3>
  );
}

function CardVisualShowcase({ type }: { type: PhilosophyCardItem['type'] }) {
  if (type === 'fragmented') {
    return (
      <div className="relative h-48 w-full overflow-hidden flex flex-col justify-end p-5">
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        >
          <rect
            x="-30"
            y="24"
            width="320"
            height="140"
            rx="70"
            stroke="#38BDF8"
            strokeOpacity="0.25"
            strokeWidth="12"
            transform="rotate(-12 140 90)"
          />
          <rect
            x="-10"
            y="46"
            width="280"
            height="100"
            rx="50"
            stroke="#DF2734"
            strokeOpacity="0.22"
            strokeWidth="10"
            transform="rotate(-12 140 90)"
          />
        </svg>

        <div className="relative z-10 space-y-2.5">
          <div className="flex items-center justify-between bg-[#151822]/95 border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-lg -rotate-2">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-sky-500/20 text-sky-400 text-[10px] font-bold flex items-center justify-center">
                Pd
              </span>
              <span className="text-xs font-semibold text-zinc-200">Investor Deck v4</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold tabular-nums">
              3 fonts
            </span>
          </div>

          <div className="flex items-center justify-between bg-[#151822]/95 border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-lg rotate-1 translate-x-2">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-[#DF2734]/20 text-[#DF2734] text-[10px] font-bold flex items-center justify-center">
                Pk
              </span>
              <span className="text-xs font-semibold text-zinc-200">Print Packaging</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DF2734] text-white text-[10px] font-bold">
              Off-grid
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'template') {
    return (
      <div className="relative h-48 w-full overflow-hidden border-t border-black/[0.05] bg-[#FCFCFD] p-5 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full border-[14px] border-[#DF2734]/[0.06] pointer-events-none"
        />

        <div className="relative w-full bg-white rounded-2xl border border-black/[0.06] p-3.5 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.12)]">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <p className="text-xs font-bold text-[#111216]">Stock Sans Preset</p>
              <p className="text-[11px] text-zinc-400 tabular-nums">Distinctiveness: 8%</p>
            </div>
            <span className="text-[10px] font-semibold text-[#DF2734] bg-[#DF2734]/10 px-2 py-0.5 rounded-full">
              Generic
            </span>
          </div>

          <p className="text-[10px] text-zinc-400 mt-2 mb-1.5">Missing brand markers:</p>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full">
              Custom Type
            </span>
            <span className="text-[10px] font-medium text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full">
              Swiss Grid
            </span>
          </div>

          <div className="absolute -bottom-3 right-2 inline-flex items-center gap-1.5 bg-[#0E1017] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-md">
            <MousePointer2 className="w-3 h-3 text-[#DF2734]" aria-hidden="true" />
            <span>Discard Preset</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'hierarchy') {
    return (
      <div className="relative h-48 w-full overflow-hidden p-5 flex flex-col items-center justify-end">
        <div className="relative w-40 h-28 flex items-center justify-center">
          <div className="absolute w-36 h-36 rounded-full border border-white/[0.07]" />
          <div className="absolute w-24 h-24 rounded-full border border-white/[0.09]" />
          <div className="w-11 h-11 rounded-full bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center text-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
            <Lock className="w-4 h-4" aria-hidden="true" />
          </div>

          <span className="absolute -top-1 left-0 bg-[#151822] border border-white/10 text-[10px] font-medium text-zinc-300 px-2.5 py-0.5 rounded-full">
            Grid Weight
          </span>
          <span className="absolute top-8 -right-2 bg-[#151822] border border-white/10 text-[10px] font-medium text-zinc-300 px-2.5 py-0.5 rounded-full">
            Focal Anchor
          </span>
        </div>

        <div className="relative z-10 w-full mt-2 rounded-2xl bg-[#151822]/90 border border-white/[0.07] py-2.5 px-3 text-center">
          <p className="text-[11px] font-bold text-cyan-400">Optical Order Undefined</p>
          <p className="text-[10px] text-zinc-400">Competing weights flatten the layout</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden border-t border-black/[0.05] bg-[#FCFCFD] p-5 flex flex-col items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute w-52 h-52 rounded-full border border-dashed border-emerald-500/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-36 h-36 rounded-full border border-emerald-500/15 pointer-events-none"
      />

      <div className="relative z-10 flex items-center gap-4 mb-4">
        <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-xs">
          <Send className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="w-12 border-t border-dashed border-zinc-300" />
        <div className="w-11 h-11 rounded-full bg-zinc-50 border border-black/[0.08] text-zinc-400 flex items-center justify-center">
          <Mail className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>

      <div className="relative z-10 px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[10px] font-mono tracking-wider text-zinc-500 uppercase shadow-2xs">
        No Live Tokens Synced
      </div>
    </div>
  );
}

const CARD_STYLES: Record<
  PhilosophyCardItem['type'],
  { isDark: boolean; kickerColor: string; accentColor: string }
> = {
  fragmented: {
    isDark: true,
    kickerColor: 'text-sky-400',
    accentColor: 'text-[#C084FC]',
  },
  template: {
    isDark: false,
    kickerColor: 'text-[#DF2734]',
    accentColor: 'text-[#DF2734]',
  },
  hierarchy: {
    isDark: true,
    kickerColor: 'text-cyan-400',
    accentColor: 'text-cyan-400',
  },
  static: {
    isDark: false,
    kickerColor: 'text-emerald-600',
    accentColor: 'text-emerald-600',
  },
};

export default function PhilosophyCards() {
  return (
    <section
      id="philosophy"
      className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-10 bg-white dark:bg-[#0D0F16] relative z-10 overflow-hidden border-y border-black/[0.04] dark:border-white/[0.06] transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 md:mb-16 space-y-2.5 sm:space-y-3">
          <span className="text-[11px] sm:text-[12px] font-semibold tracking-wide text-[#DF2734] uppercase">
            Design Philosophy
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#111216] dark:text-white leading-[1.12] tracking-tight max-w-3xl">
            Brands don&apos;t lack talent.{' '}
            <span className="font-artsy italic font-normal text-[1.1em] text-[#DF2734]">
              They lack a system.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 w-full">
          {PHILOSOPHY_CARDS.map((card, idx) => {
            const style = CARD_STYLES[card.type];
            return (
              <motion.div
                key={card.index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group flex flex-col justify-between rounded-[24px] sm:rounded-[32px] overflow-hidden min-h-[340px] sm:min-h-[410px] md:min-h-[450px] transition-shadow duration-300 ${
                  style.isDark
                    ? 'bg-[#0E1017] text-white border border-white/[0.08] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] dark:bg-[#141824]'
                    : 'bg-white text-[#111216] border border-black/[0.07] shadow-[0_20px_48px_-24px_rgba(0,0,0,0.1)]'
                }`}
              >
                <div className="p-5 sm:p-6 pb-2 text-center">
                  <span
                    className={`text-[11px] font-semibold tracking-wide block mb-2 ${style.kickerColor}`}
                  >
                    Challenge {card.index}
                  </span>
                  <SplitHeading
                    title={card.title}
                    accentClass={style.accentColor}
                    isDarkCard={style.isDark}
                  />
                  <p
                    className={`text-[13px] sm:text-[14px] leading-relaxed mx-auto max-w-[260px] ${
                      style.isDark ? 'text-zinc-400' : 'text-[#52525B]'
                    }`}
                  >
                    {card.subtitle}
                  </p>
                </div>

                <CardVisualShowcase type={card.type} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
