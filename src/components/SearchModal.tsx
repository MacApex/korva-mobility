import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  MagnifyingGlass,
  Package,
  Question,
  Wrench,
  X,
} from '@phosphor-icons/react';
import {
  ACCESSORIES,
  FAQS,
  PRODUCT_MODELS,
  formatPrice,
  type ModelId,
} from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore, type PageRoute } from '../context/StoreContext';

const DIALOG_CLOSEDBY_ATTR = {
  closedby: 'any',
} as unknown as React.DialogHTMLAttributes<HTMLDialogElement>;

export function SearchModal() {
  const {
    lang,
    currency,
    navigate,
    setSelectedModelId,
    searchDialogRef,
    closeSearch,
  } = useStore();
  const copy = getCopy(lang);

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const backdropPressRef = useRef(false);

  const trimmed = query.trim().toLowerCase();

  useEffect(() => {
    const dialog = searchDialogRef.current;
    if (!dialog) return;
    const observer = new MutationObserver(() => {
      if (dialog.open) {
        window.requestAnimationFrame(() => inputRef.current?.focus());
      } else {
        setQuery('');
      }
    });
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    return () => observer.disconnect();
  }, [searchDialogRef]);

  const matchedModels = useMemo(() => {
    if (!trimmed) return PRODUCT_MODELS;
    return PRODUCT_MODELS.filter((m) => {
      const hay = `${m.name} ${m.driveTag.en} ${m.driveTag.zh} ${m.summary.en} ${m.summary.zh} ${m.fullSpecs.motorPower} ${m.fullSpecs.battery}`.toLowerCase();
      return hay.includes(trimmed);
    });
  }, [trimmed]);

  const matchedAccessories = useMemo(() => {
    if (!trimmed) return ACCESSORIES.slice(0, 3);
    return ACCESSORIES.filter((a) => {
      const hay = `${a.name.en} ${a.name.zh} ${a.description.en} ${a.description.zh} ${a.category} ${a.compatibility}`.toLowerCase();
      return hay.includes(trimmed);
    });
  }, [trimmed]);

  const matchedArticles = useMemo(() => {
    if (!trimmed) return [];
    return copy.journal.articles.filter((a) => {
      const hay = `${a.title} ${a.excerpt} ${a.category}`.toLowerCase();
      return hay.includes(trimmed);
    });
  }, [trimmed, copy.journal.articles]);

  const matchedFaqs = useMemo(() => {
    if (!trimmed) return [];
    return FAQS.filter((f) => {
      const hay = `${f.q.en} ${f.q.zh} ${f.a.en} ${f.a.zh}`.toLowerCase();
      return hay.includes(trimmed);
    }).slice(0, 3);
  }, [trimmed]);

  const totalMatches =
    matchedModels.length +
    matchedAccessories.length +
    matchedArticles.length +
    matchedFaqs.length;

  const handleSelectModel = (modelId: ModelId) => {
    setSelectedModelId(modelId);
    closeSearch();
    navigate('shop');
  };

  const handleGoRoute = (target: PageRoute, scrollSelector?: string) => {
    closeSearch();
    navigate(target);
    if (scrollSelector) {
      window.setTimeout(() => {
        const el = document.querySelector(scrollSelector);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    }
  };

  const handleBackdropDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    backdropPressRef.current = e.target === searchDialogRef.current;
  };

  const handleBackdropUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (backdropPressRef.current && e.target === searchDialogRef.current) {
      closeSearch();
    }
    backdropPressRef.current = false;
  };

  const quickChips =
    lang === 'en'
      ? ['KORVA R4', 'Battery', 'Trailer', 'IPX5', 'Folding']
      : ['KORVA R4', '电池', '拖车', '折叠', '避震'];

  return (
    <dialog
      ref={searchDialogRef}
      {...DIALOG_CLOSEDBY_ATTR}
      onPointerDown={handleBackdropDown}
      onPointerUp={handleBackdropUp}
      aria-label={lang === 'en' ? 'Search KORVA store' : '搜索 KORVA 全站'}
      className="m-auto mt-[8vh] max-h-[80dvh] w-[min(94vw,680px)] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--ink-primary)] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col max-h-[80dvh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-5">
          <MagnifyingGlass
            size={20}
            weight="bold"
            className="shrink-0 text-[#FF5500]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search wagons, accessories, specs, or guides...'
                : '搜索车型、配件、参数或实测指南...'
            }
            className="min-w-0 flex-1 bg-transparent text-sm sm:text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="rounded-md px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              {lang === 'en' ? 'Clear' : '清空'}
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label={lang === 'en' ? 'Close search' : '关闭搜索'}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-4 py-2.5 sm:px-5">
          <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
            {lang === 'en' ? 'Popular:' : '热门搜索：'}
          </span>
          {quickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="cursor-pointer rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Live Search Results */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {totalMatches === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                {lang === 'en'
                  ? `No results for "${query}"`
                  : `未找到与“${query}”相关的结果`}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
                {lang === 'en'
                  ? 'Try searching for KORVA R4, battery, trailer, climbing, or waterproof.'
                  : '可尝试搜索 KORVA R4、电池、拖车、爬坡或防水。'}
              </p>
            </div>
          ) : (
            <>
              {matchedModels.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Electric Riding Wagons' : '电动可骑行车型'}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {matchedModels.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => handleSelectModel(model.id)}
                        className="group flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 text-left transition-colors hover:border-[#FF5500] cursor-pointer"
                      >
                        <img
                          src={model.defaultImage}
                          alt={model.name}
                          className="h-12 w-16 shrink-0 rounded-lg bg-[#101318] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-display text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[#FF5500]">
                              {model.name}
                            </span>
                            <span className="shrink-0 font-mono-tech text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                              {formatPrice(model.priceUsd, currency)}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[var(--ink-secondary)]">
                            {model.driveTag[lang]} · {model.fullSpecs.motorPower}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedAccessories.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Modular Accessories' : '模块化配件'}
                  </p>
                  <div className="space-y-1.5">
                    {matchedAccessories.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => handleGoRoute('shop', '#accessories')}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-left transition-colors hover:border-[#FF5500] cursor-pointer"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Package
                            size={17}
                            weight="bold"
                            className="shrink-0 text-[#FF5500]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[#FF5500]">
                              {acc.name[lang]}
                            </p>
                            <p className="truncate text-xs text-[var(--ink-secondary)]">
                              {acc.compatibility}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono-tech text-xs font-semibold text-[var(--ink-primary)] tabular-nums">
                          {formatPrice(acc.priceUsd, currency)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedArticles.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Field Journal' : '户外日志'}
                  </p>
                  <div className="space-y-1.5">
                    {matchedArticles.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => handleGoRoute('journal')}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-left transition-colors hover:border-[#FF5500] cursor-pointer"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <BookOpen
                            size={17}
                            weight="bold"
                            className="shrink-0 text-[#FF5500]"
                            aria-hidden="true"
                          />
                          <p className="truncate text-sm font-medium text-[var(--ink-primary)] group-hover:text-[#FF5500]">
                            {article.title}
                          </p>
                        </div>
                        <ArrowRight size={14} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedFaqs.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Support & FAQ' : '常见问题与工程支持'}
                  </p>
                  <div className="space-y-1.5">
                    {matchedFaqs.map((faq) => (
                      <button
                        key={faq.id}
                        type="button"
                        onClick={() => handleGoRoute('support')}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-left transition-colors hover:border-[#FF5500] cursor-pointer"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Question
                            size={17}
                            weight="bold"
                            className="shrink-0 text-[#FF5500]"
                            aria-hidden="true"
                          />
                          <p className="truncate text-sm font-medium text-[var(--ink-primary)] group-hover:text-[#FF5500]">
                            {faq.q[lang]}
                          </p>
                        </div>
                        <ArrowRight size={14} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!trimmed && (
                <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleGoRoute('engineering')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    <Wrench size={14} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Explore Engineering' : '查看工程拆解'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGoRoute('offers')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    <span>{lang === 'en' ? 'Launch Offers ($100 Off)' : '首发立减 $100 礼遇'}</span>
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
