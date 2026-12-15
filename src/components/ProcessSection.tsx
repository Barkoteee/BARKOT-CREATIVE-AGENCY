import { Compass, Layers, PackageCheck } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';

const STEP_ICONS = [Compass, Layers, PackageCheck];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] dark:bg-[#090A0F] relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1640px] mx-auto">
        <div className="text-center space-y-3 sm:space-y-4 mb-10 sm:mb-16 md:mb-24">
          <div className="w-8 sm:w-10 h-1 sm:h-1.5 rounded-full bg-[#DF2734] mx-auto mb-2 sm:mb-3" />
          <h2 className="text-2xl sm:text-3xl md:text-[44px] font-bold text-[#111216] dark:text-white leading-[1.1] sm:leading-[1.08] tracking-tight">
            How it works
          </h2>
          <p className="text-[#52525B] dark:text-zinc-400 text-[14px] sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed font-medium">
            From raw creative brief to a production-ready visual language, engineered in transparent weekly sprints.
          </p>
        </div>

        {/* Desktop Curved S-Path Diagram */}
        <div className="hidden md:block relative w-full pt-8 pb-6">
          <div className="relative h-[220px] w-full">
            <svg
              viewBox="0 0 1000 220"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <path
                d="M 160 155 C 310 155, 340 45, 500 45 C 660 45, 690 155, 840 155"
                className="stroke-zinc-200 dark:stroke-zinc-800"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M 160 155 C 310 155, 340 45, 500 45"
                stroke="#DF2734"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Diamond Node 1 */}
            <div className="absolute left-[16%] top-[155px] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-16 h-16 bg-white dark:bg-[#141722] border border-black/10 dark:border-white/10 rounded-2xl shadow-sm flex items-center justify-center text-[#DF2734] rotate-45 transition-transform duration-300 hover:scale-110">
                <div className="-rotate-45">
                  <Compass className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Diamond Node 2 (elevated peak) */}
            <div className="absolute left-[50%] top-[45px] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-16 h-16 bg-[#0E1017] dark:bg-[#DF2734] border border-white/10 rounded-2xl shadow-md flex items-center justify-center text-[#DF2734] dark:text-white rotate-45 transition-transform duration-300 hover:scale-110">
                <div className="-rotate-45">
                  <Layers className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Diamond Node 3 */}
            <div className="absolute left-[84%] top-[155px] -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-16 h-16 bg-white dark:bg-[#141722] border border-black/10 dark:border-white/10 rounded-2xl shadow-sm flex items-center justify-center text-[#DF2734] rotate-45 transition-transform duration-300 hover:scale-110">
                <div className="-rotate-45">
                  <PackageCheck className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white dark:bg-[#11131C] rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] p-7 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.06)] dark:shadow-none"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold tabular-nums text-[#DF2734]">
                    Step 0{step.number}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    {step.deliverable}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#111216] dark:text-white tracking-tight mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Process Cards */}
        <div className="md:hidden space-y-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={step.number}
                className="bg-white dark:bg-[#11131C] rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] p-5 shadow-xs"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0E1017] dark:bg-white/10 text-[#DF2734] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-semibold tabular-nums text-[#DF2734] block">
                      Step 0{step.number}
                    </span>
                    <h3 className="text-[16px] font-bold text-[#111216] dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <p className="text-[13.5px] text-[#52525B] dark:text-zinc-400 leading-relaxed mb-2.5">
                  {step.description}
                </p>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium">
                  {step.deliverable}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
