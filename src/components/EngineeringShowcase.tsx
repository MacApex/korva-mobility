import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENGINEERING_PILLARS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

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
              opacity: 0.35,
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

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] bg-[#0B0D10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#FF5500]">
            {copy.engineering.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F2F4F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {copy.engineering.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6B0BE] sm:text-lg">
            {copy.engineering.sub}
          </p>
        </div>

        <div className="mt-12 space-y-6 lg:mt-16 lg:space-y-0">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const isLast = idx === ENGINEERING_PILLARS.length - 1;
            return (
              <div
                key={pillar.id}
                style={{ zIndex: idx + 1 }}
                className={`eng-stack-card relative ${
                  isLast ? 'lg:pt-20 lg:pb-8' : 'lg:min-h-[82dvh] lg:pt-20 lg:pb-12'
                }`}
              >
                <article className="eng-panel-inner overflow-hidden rounded-xl border border-white/[0.09] bg-[#12151B] will-change-transform">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="aspect-[4/3] overflow-hidden bg-[#0D0F13] lg:col-span-6 lg:aspect-auto lg:min-h-[440px]">
                      <img
                        src={pillar.image}
                        alt={pillar.alt[lang]}
                        loading="lazy"
                        width={1200}
                        height={900}
                        className="block h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-8 border-t border-white/[0.08] p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:p-10">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono-tech text-sm font-semibold text-[#FF5500] tabular-nums">
                            {pillar.index} / 05
                          </span>
                          <span className="inline-flex items-center rounded-md border border-white/[0.12] bg-[#1C2028] px-3 py-1 font-mono-tech text-xs font-medium text-[#F2F4F7]">
                            {pillar.metric}
                          </span>
                        </div>

                        <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-[#F2F4F7] sm:text-3xl">
                          {pillar.title[lang]}
                        </h3>
                        <p className="mt-3 text-base font-medium text-[#D6DAE2]">
                          {pillar.subtitle[lang]}
                        </p>
                        <p className="mt-5 text-sm leading-relaxed text-[#A6B0BE] sm:text-[15px]">
                          {pillar.detail[lang]}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/[0.08] pt-5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          {ENGINEERING_PILLARS.map((step, stepIdx) => (
                            <span
                              key={step.id}
                              className={`h-1 rounded-full transition-colors ${
                                stepIdx === idx ? 'w-7 bg-[#FF5500]' : 'w-2 bg-white/[0.16]'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-mono-tech text-xs text-[#7C8391] tabular-nums">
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
