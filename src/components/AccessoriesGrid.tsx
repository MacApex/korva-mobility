import { useState } from 'react';
import { Check, Plus } from '@phosphor-icons/react';
import { ACCESSORIES, formatPrice, type AccessoryItem } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { SpotlightCard } from './MotionPrimitives';

type CategoryFilter = 'all' | AccessoryItem['category'];

const CATEGORY_KEYS: CategoryFilter[] = ['all', 'storage', 'towing', 'power', 'comfort'];

export function AccessoriesGrid() {
  const { lang, currency, addItem } = useStore();
  const copy = getCopy(lang);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? ACCESSORIES
      : ACCESSORIES.filter((item) => item.category === activeCategory);

  const handleAdd = (item: AccessoryItem) => {
    addItem({
      key: `acc-${item.id}`,
      name: item.name[lang],
      variant: item.compatibility,
      priceUsd: item.priceUsd,
      image: item.image,
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === item.id ? null : current));
    }, 1400);
  };

  return (
    <section
      id="accessories"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {copy.accessories.heading}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              {copy.accessories.sub}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Filter accessories by category' : '按类别筛选配件'}
            className="flex flex-wrap gap-2 shrink-0"
          >
            {CATEGORY_KEYS.map((key) => {
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveCategory(key)}
                  aria-pressed={isActive}
                  className={`btn-tactile cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {copy.accessories[key]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isJustAdded = justAddedId === item.id;
            return (
              <SpotlightCard
                key={item.id}
                as="article"
                delay={idx * 0.05}
                className="group flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#12151B]">
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    width={900}
                    height={900}
                    className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="relative z-20 flex flex-1 flex-col justify-between gap-5 border-t border-[var(--border-hairline)] p-6">
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.compatibility}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.description[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                    <span className="font-display text-xl font-semibold text-[var(--ink-primary)] tabular-nums">
                      {formatPrice(item.priceUsd, currency)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium ${
                        isJustAdded
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check size={16} weight="bold" aria-hidden="true" />
                          <span>{copy.configurator.addedFeedback}</span>
                        </>
                      ) : (
                        <>
                          <Plus size={16} weight="bold" aria-hidden="true" />
                          <span>{copy.accessories.add}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
