import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface IntroCurtainProps {
  isVisible: boolean;
  onFinish: () => void;
}

export default function IntroCurtain({ isVisible, onFinish }: IntroCurtainProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const start = performance.now();
    const duration = 2350;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out curve for the numeric counter
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      onFinish();
    }, 2750);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFinish();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#090A0F] text-white flex flex-col items-center justify-center px-6 overflow-hidden select-none border-b border-[#DF2734]/50"
          aria-label="Barkot Studio opening sequence"
        >
          {/* Ambient Crimson Radial Spotlight */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1.08 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full bg-[radial-gradient(circle,rgba(223,39,52,0.22)_0%,rgba(223,39,52,0.05)_45%,transparent_70%)] blur-2xl"
          />

          {/* Subtle Architectural Grid Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Center Lockup */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            {/* Brand Mark with Orbiting Crimson Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.65, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-5 sm:mb-6"
            >
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: [0.25, 0.75, 0.35], scale: [1, 1.14, 1.04] }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
                className="absolute -inset-3 rounded-2xl border border-[#DF2734]/45"
              />
              <img
                src="/assets/optimized/barkot-logo.webp"
                alt="Barkot Studio"
                width={56}
                height={56}
                decoding="sync"
                fetchPriority="high"
                className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover shadow-[0_14px_35px_-8px_rgba(223,39,52,0.55)] ring-1 ring-white/15"
              />
            </motion.div>

            {/* Masked Kinetic Wordmark Reveal */}
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white"
              >
                Barkot Studio
              </motion.div>
            </div>

            <div className="overflow-hidden mt-1">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-zinc-400"
              >
                Creative Agency
              </motion.p>
            </div>

            {/* Precision Crimson Sweep Bar + Counter */}
            <div className="w-48 sm:w-64 mt-7 space-y-2.5">
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.15, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#DF2734] via-[#ff4d5a] to-[#DF2734] shadow-[0_0_12px_rgba(223,39,52,0.85)]"
                />
              </div>

              <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tabular-nums text-zinc-500">
                <span>Brand · Social · Web</span>
                <span className="text-[#DF2734] font-bold">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </div>
          </div>

          {/* Subtle Skip Button */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            onClick={onFinish}
            className="absolute bottom-6 right-6 text-xs font-medium tracking-wider uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer px-3 py-1.5 rounded-full border border-white/10 hover:border-white/25"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
