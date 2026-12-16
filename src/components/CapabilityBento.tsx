import { BatteryCharging, Gauge } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';
import { AnimatedCounter, SplitHeading, SpotlightCard } from './MotionPrimitives';

export function CapabilityBento() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  const [powerCard, loadCard, speedCard, rangeCard] = copy.bento.cards;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="py-12 sm:py-14 px-5 sm:px-8 bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <SplitHeading
            as="h2"
            id="capabilities-heading"
            text={copy.bento.heading}
            className="text-2xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-[var(--ink-primary)]"
          />
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
            {copy.bento.sub}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Top-left 7-col: Macro photography (3000W Dual-Axle Peak Output) */}
          <SpotlightCard
            as="article"
            delay={0}
            spotlightColor="rgba(255, 85, 0, 0.16)"
            className="md:col-span-7 min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[#12151B] border border-[var(--border-hairline)] surface-card p-7 sm:p-9 flex flex-col justify-between group"
          >
            <img
              src="./media/eng-suspension.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-75 dark:opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/92 via-[#0B0D10]/55 to-[#0B0D10]/20"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-medium text-[#FF6A1A]">
                01 / Drive
              </span>
              <span className="h-px w-10 bg-white/30" aria-hidden="true" />
            </div>

            <div className="relative z-10 mt-14">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-white">
                <AnimatedCounter value={powerCard.k} />
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {powerCard.label}
              </h3>
              <p className="mt-2 max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#D6DCE6]">
                {powerCard.desc}
              </p>
            </div>
          </SpotlightCard>

          {/* Top-right 5-col: Technical grid card (10 mph Controlled Ride Speed) */}
          <SpotlightCard
            as="article"
            delay={0.08}
            spotlightColor="rgba(255, 85, 0, 0.10)"
            className="md:col-span-5 tech-grid-surface min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-medium text-[var(--ink-secondary)]">
                02 / Control
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[#FF5500]">
                <Gauge size={19} weight="bold" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 mt-12">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[var(--ink-primary)]">
                <AnimatedCounter value={speedCard.k} />
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                {speedCard.label}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {speedCard.desc}
              </p>
            </div>
          </SpotlightCard>

          {/* Bottom-left 5-col: Technical grid card (18.6 mi Single-Charge Range) */}
          <SpotlightCard
            as="article"
            delay={0.14}
            spotlightColor="rgba(255, 85, 0, 0.10)"
            className="md:col-span-5 tech-grid-surface min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-medium text-[var(--ink-secondary)]">
                03 / Energy
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[#FF5500]">
                <BatteryCharging size={19} weight="bold" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 mt-12">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[var(--ink-primary)]">
                <AnimatedCounter value={rangeCard.k} />
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                {rangeCard.label}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {rangeCard.desc}
              </p>
            </div>
          </SpotlightCard>

          {/* Bottom-right 7-col: Macro photography (661 lbs Dynamic Load Rating) */}
          <SpotlightCard
            as="article"
            delay={0.2}
            spotlightColor="rgba(255, 85, 0, 0.16)"
            className="md:col-span-7 min-h-[300px] sm:min-h-[330px] rounded-2xl bg-[#12151B] border border-[var(--border-hairline)] surface-card p-7 sm:p-9 flex flex-col justify-between group"
          >
            <img
              src="./media/eng-frame.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-75 dark:opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/92 via-[#0B0D10]/55 to-[#0B0D10]/20"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-medium text-[#FF6A1A]">
                04 / Chassis
              </span>
              <span className="h-px w-10 bg-white/30" aria-hidden="true" />
            </div>

            <div className="relative z-10 mt-14">
              <p className="font-mono-tech text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-white">
                <AnimatedCounter value={loadCard.k} />
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {loadCard.label}
              </h3>
              <p className="mt-2 max-w-[44ch] text-sm sm:text-base leading-relaxed text-[#D6DCE6]">
                {loadCard.desc}
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
