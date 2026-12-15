import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] dark:bg-[#090A0F] transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-24">
          {/* Sticky Left Heading Column */}
          <div className="lg:w-[35%]">
            <div className="lg:sticky lg:top-28 pt-1 sm:pt-2 space-y-3 sm:space-y-5">
              <div className="flex items-center gap-2.5 sm:gap-3 text-zinc-500 dark:text-zinc-400 text-xs sm:text-[13px] font-semibold tracking-tight uppercase">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#DF2734] rounded-sm shrink-0" aria-hidden="true" />
                <span>FAQ</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-[24px] sm:text-[28px] md:text-[34px] font-bold text-[#111216] dark:text-white leading-[1.12] tracking-tight">
                  Got a question?
                </h2>
                <p className="text-[24px] sm:text-[28px] md:text-[34px] font-bold text-zinc-400 dark:text-zinc-500 leading-[1.12] tracking-tight">
                  We&apos;ve got answers.
                </p>
              </div>
            </div>
          </div>

          {/* Right Accordion Stack */}
          <div className="lg:w-[65%] flex flex-col gap-3 sm:gap-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="bg-white dark:bg-[#11131C] rounded-[22px] sm:rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_6px_20px_-14px_rgba(0,0,0,0.06)] dark:shadow-none overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left group p-4 sm:p-5 md:p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#DF2734]"
                  >
                    <span
                      className={`text-[14.5px] sm:text-[16px] md:text-[17px] tracking-tight leading-snug pr-4 sm:pr-8 transition-colors ${
                        isOpen
                          ? 'font-bold text-[#111216] dark:text-white'
                          : 'font-semibold text-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#0E1017] text-white border-[#0E1017] dark:bg-[#DF2734] dark:border-[#DF2734]'
                          : 'bg-zinc-50 text-zinc-500 border-black/[0.08] group-hover:text-[#111216] dark:bg-white/5 dark:text-zinc-400 dark:border-white/10 dark:group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-6 pt-0">
                          <p className="text-[13px] sm:text-[14px] md:text-[15px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
