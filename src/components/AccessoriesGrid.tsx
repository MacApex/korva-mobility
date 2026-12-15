import { useState } from 'react';
import { Check, Plus } from '@phosphor-icons/react';
import { ACCESSORIES, formatPrice, type AccessoryItem } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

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
      className="border-t border-white/[0.08] bg-[#0B0D10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F2F4F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {copy.accessories.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6B0BE] sm:text-lg">
            {copy.accessories.sub}
          </p>
        </div>

        <div
          role="group"
          aria-label={lang === 'en' ? 'Filter accessories by category' : '按类别筛选配件'}
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {CATEGORY_KEYS.map((key) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                aria-pressed={isActive}
                className={`btn-tactile cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium ${
                  isActive
                    ? 'border-[#FF5500] bg-[#FF5500] text-[#0B0D10]'
                    : 'border-white/[0.1] bg-[#12151B] text-[#A6B0BE] hover:border-white/25 hover:text-[#F2F4F7]'
                }`}
              >
                {copy.accessories[key]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isJustAdded = justAddedId === item.id;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#12151B]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#0D0F13]">
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    width={900}
                    height={900}
                    className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 border-t border-white/[0.06] p-6">
                  <div>
                    <p className="font-mono-tech text-xs text-[#A6B0BE]">
                      {item.compatibility}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F2F4F7]">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A6B0BE]">
                      {item.description[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                    <span className="font-display text-xl font-semibold text-[#F2F4F7] tabular-nums">
                      {formatPrice(item.priceUsd, currency)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium ${
                        isJustAdded
                          ? 'border-[#FF5500] bg-[#FF5500] text-[#0B0D10]'
                          : 'border-white/[0.12] bg-[#1C2028] text-[#F2F4F7] hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-[#0B0D10]'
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
