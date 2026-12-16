import { useState } from 'react';
import { Compass, Gauge } from '@phosphor-icons/react';
import { COCKPIT_HOTSPOTS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { BrandMark } from './BrandMark';
import { SplitHeading } from './MotionPrimitives';

export function CockpitInspector() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const [activeId, setActiveId] = useState<string>(COCKPIT_HOTSPOTS[2].id);

  const activeSpot =
    COCKPIT_HOTSPOTS.find((spot) => spot.id === activeId) ?? COCKPIT_HOTSPOTS[0];

  return (
    <section
      id="cockpit"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <SplitHeading
            as="h2"
            text={copy.cockpit.heading}
            className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {copy.cockpit.sub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0D0F13] shadow-[0_6px_24px_rgba(15,23,42,0.08)] dark:shadow-none">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src="./media/handlebar-cockpit.jpg"
                  alt={
                    lang === 'en'
                      ? 'KORVA handlebar cockpit with thumb throttle, brake lever, mode switch, and 2.4-inch OLED display'
                      : 'KORVA 车把驾驶舱实景，包含拇指油门、电子手刹、驱控开关与 2.4 寸 OLED 仪表'
                  }
                  loading="lazy"
                  width={1600}
                  height={1000}
                  className="block h-full w-full object-cover"
                />

                {COCKPIT_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={isActive}
                      aria-label={`${spot.code}: ${spot.title[lang]}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`group absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full font-mono-tech text-xs font-semibold transition-transform focus-visible:outline-2 focus-visible:outline-[#FF5500] focus-visible:outline-offset-2 sm:h-10 sm:w-10 ${
                        isActive
                          ? 'z-20 scale-105 bg-[#FF5500] text-white shadow-[0_0_0_3px_rgba(11,13,16,0.85)]'
                          : 'z-10 border border-white/35 bg-[#12151B]/90 text-[#F2F4F7] hover:scale-105 hover:border-[#FF5500] hover:bg-[#1C2028]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="hotspot-pulse pointer-events-none absolute inset-0 rounded-full bg-[#FF5500]/50"
                        />
                      )}
                      <span className="relative z-10">{spot.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="group"
              aria-label={lang === 'en' ? 'Handlebar control selector' : '车把控制项切换'}
              className="mt-4 flex flex-wrap gap-2"
            >
              {COCKPIT_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-pressed={isActive}
                    className={`btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                      isActive
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded font-mono-tech text-[11px] font-semibold ${
                        isActive
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      {spot.code}
                    </span>
                    <span className="max-w-[180px] truncate">{spot.title[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="tech-grid-surface rounded-xl border border-slate-900/15 bg-[#090B0F] p-6 text-[#F2F4F7] shadow-[0_8px_24px_rgba(15,23,42,0.12)] dark:border-white/[0.12] dark:shadow-none">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.1] pb-3.5">
                <div className="flex items-center gap-2">
                  <BrandMark variant="mark" className="h-4 w-4 shrink-0" />
                  <span className="font-mono-tech text-xs font-medium text-[#A6B0BE]">
                    {copy.cockpit.oledHeader}
                  </span>
                </div>

                <div
                  className="flex items-center gap-2"
                  aria-label={lang === 'en' ? 'Battery charge 5 of 5 bars' : '电池电量 5 格满电'}
                >
                  <span className="font-mono-tech text-[11px] text-[#A6B0BE]">36V</span>
                  <div className="flex items-center gap-0.5 rounded border border-white/25 p-0.5">
                    {[0, 1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className="h-3 w-1.5 rounded-[1px] bg-emerald-400"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-[#F2F4F7] tabular-nums">
                    {activeSpot.telemetrySpeed}
                  </span>
                  <span className="font-mono-tech text-xs text-[#7C8594]">MPH</span>
                </div>

                <span className="rounded-md border border-[#FF5500]/40 bg-[#FF5500]/16 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#FF5500]">
                  {activeSpot.telemetryGear}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.1] pt-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF5500]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs text-[#D8DDE6]">
                    {activeSpot.telemetryMode[lang]}
                  </span>
                </div>
                <span className="font-mono-tech text-xs text-[#7C8594]">
                  PIN {activeSpot.code}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] font-mono-tech text-sm font-semibold text-white">
                  {activeSpot.code}
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {activeSpot.title[lang]}
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                    <Gauge size={18} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                    <span>{copy.cockpit.ridingLabel}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeSpot.ridingAction[lang]}
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                    <Compass size={18} weight="bold" className="text-[var(--ink-secondary)]" aria-hidden="true" />
                    <span>{copy.cockpit.towingLabel}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeSpot.towingAction[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
