import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENGINEERING_PILLARS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { SplitHeading } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function EngineeringShowcase() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.eng-stack-card');
        if (cards.length < 2) return;

        const lastCard = cards[cards.length - 1];

        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return;

          ScrollTrigger.create({
            trigger: card,
            start: 'top top',
            endTrigger: lastCard,
            end: 'top top',
            pin: true,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });

          const innerPanel = card.querySelector<HTMLElement>('.eng-panel-inner');
          if (innerPanel) {
            gsap.to(innerPanel, {
              scale: 0.96,
              opacity: 0.4,
              ease: 'none',
              scrollTrigger: {
                trigger: cards[idx + 1],
                start: 'top 85%',
                end: 'top 15%',
                scrub: true,
              },
            });
          }
        });
      });
    }, sectionRef);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const postTransitionTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(postTransitionTimer);
      ctx.revert();
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };
  }, []);

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative bg-[var(--bg-canvas)] pt-6 pb-10 sm:pt-8 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {copy.engineering.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              immediate
              text={copy.engineering.heading}
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
            />
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            {copy.engineering.sub}
          </p>
        </div>

        <div className="mt-6 space-y-5 lg:mt-6 lg:space-y-0">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isLast = idx === ENGINEERING_PILLARS.length - 1;
            return (
              <div
                key={pillar.id}
                style={{ zIndex: idx + 1 }}
                className={`eng-stack-card relative ${
                  isLast ? 'lg:pt-20 lg:pb-6' : 'lg:min-h-[72dvh] lg:pt-20 lg:pb-8'
                }`}
              >
                <article className="eng-panel-inner overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_8px_28px_rgba(15,23,42,0.07)] dark:shadow-none will-change-transform">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="aspect-[4/3] overflow-hidden bg-[#12151B] lg:col-span-6 lg:aspect-auto lg:min-h-[440px]">
                      <img
                        src={pillar.image}
                        alt={pillar.alt[lang]}
                        loading="lazy"
                        width={1200}
                        height={900}
                        className="block h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-8 border-t border-[var(--border-hairline)] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:p-10">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono-tech text-sm font-semibold text-[var(--accent)] tabular-nums">
                            {pillar.index} / 05
                          </span>
                          <span className="inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                            {pillar.metric}
                          </span>
                        </div>

                        <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                          {pillar.title[lang]}
                        </h3>
                        <p className="mt-3 text-base font-medium text-[var(--ink-primary)]/85">
                          {pillar.subtitle[lang]}
                        </p>
                        <p className="mt-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                          {pillar.detail[lang]}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          {ENGINEERING_PILLARS.map((step, stepIdx) => (
                            <span
                              key={step.id}
                              className={`h-1 rounded-full transition-colors ${
                                stepIdx === idx
                                  ? 'w-7 bg-[var(--accent)]'
                                  : 'w-2 bg-[var(--border-strong)]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-mono-tech text-xs text-[var(--ink-muted)] tabular-nums">
                          {lang === 'en' ? `System ${pillar.index}` : `工程模块 ${pillar.index}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
