import { motion, useReducedMotion } from 'motion/react';
import { BatteryCharging, Gauge } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';

export function CapabilityBento() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();

  const [powerCard, loadCard, speedCard, rangeCard] = copy.bento.cards;

  const cardMotion = (delay: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 } as const,
    transition: { duration: 0.5, delay: prefersReducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 bg-[#0B0D10] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <h2
            id="capabilities-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#F2F4F7]"
          >
            {copy.bento.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A6B0BE]">
            {copy.bento.sub}
          </p>
        </div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Top-left 7-col: Macro photography (3000W Dual-Axle Peak Output) */}
          <motion.article
            {...cardMotion(0)}
            className="md:col-span-7 relative min-h-[300px] sm:min-h-[330px] rounded-2xl overflow-hidden bg-[#12151B] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between group"
          >
            <img
              src="./media/eng-suspension.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/72 to-[#0B0D10]/40"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#FF5500]">
                01 / Drive
              </span>
              <span className="h-px w-10 bg-white/[0.2]" aria-hidden="true" />
            </div>

            <div className="relative z-10 mt-14">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[#F2F4F7]">
                {powerCard.k}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#F2F4F7]">
                {powerCard.label}
              </h3>
              <p className="mt-2 max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#A6B0BE]">
                {powerCard.desc}
              </p>
            </div>
          </motion.article>

          {/* Top-right 5-col: Technical grid card (10 mph Controlled Ride Speed) */}
          <motion.article
            {...cardMotion(0.08)}
            className="md:col-span-5 tech-grid-surface min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[#12151B] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A6B0BE]">
                02 / Control
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1C2028] border border-white/[0.08] text-[#FF5500]">
                <Gauge size={19} weight="regular" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-12">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[#F2F4F7]">
                {speedCard.k}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#F2F4F7]">
                {speedCard.label}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#A6B0BE]">
                {speedCard.desc}
              </p>
            </div>
          </motion.article>

          {/* Bottom-left 5-col: Technical grid card (18.6 mi Single-Charge Range) */}
          <motion.article
            {...cardMotion(0.14)}
            className="md:col-span-5 tech-grid-surface min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[#12151B] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A6B0BE]">
                03 / Energy
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1C2028] border border-white/[0.08] text-[#FF5500]">
                <BatteryCharging size={19} weight="regular" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-12">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[#F2F4F7]">
                {rangeCard.k}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#F2F4F7]">
                {rangeCard.label}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#A6B0BE]">
                {rangeCard.desc}
              </p>
            </div>
          </motion.article>

          {/* Bottom-right 7-col: Macro photography (661 lbs Dynamic Load Rating) */}
          <motion.article
            {...cardMotion(0.2)}
            className="md:col-span-7 relative min-h-[300px] sm:min-h-[330px] rounded-2xl overflow-hidden bg-[#12151B] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between group"
          >
            <img
              src="./media/eng-frame.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-50 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/72 to-[#0B0D10]/40"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#FF5500]">
                04 / Chassis
              </span>
              <span className="h-px w-10 bg-white/[0.2]" aria-hidden="true" />
            </div>

            <div className="relative z-10 mt-14">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[#F2F4F7]">
                {loadCard.k}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#F2F4F7]">
                {loadCard.label}
              </h3>
              <p className="mt-2 max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#A6B0BE]">
                {loadCard.desc}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
