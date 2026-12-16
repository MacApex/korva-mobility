import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CaretDown,
  Check,
  Globe,
  List,
  MagnifyingGlass,
  Moon,
  ShoppingBag,
  Sun,
  Tag,
  User,
  X,
} from '@phosphor-icons/react';
import {
  parseHashRoute,
  routeToHash,
  useStore,
  type PageRoute,
} from '../context/StoreContext';
import { CURRENCY_OPTIONS, type Currency } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { BrandMark } from './BrandMark';
import { ScrollProgressRail } from './MotionPrimitives';
import { RegionFlag } from './RegionFlag';

export function Navbar() {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    user,
    route,
    navigate,
    totalCount,
    openCart,
    openSearch,
    openAccount,
  } = useStore();
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const slides = copy.promoBar.slides;

  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const currencyMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileDialogRef = useRef<HTMLDialogElement | null>(null);
  const backdropPressRef = useRef(false);

  const activeCurrency =
    CURRENCY_OPTIONS.find((item) => item.code === currency) ?? CURRENCY_OPTIONS[0];

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: 'home', label: copy.nav.home },
    { route: 'shop', label: copy.nav.shop },
    { route: 'offers', label: copy.nav.offers },
    { route: 'engineering', label: copy.nav.engineering },
    { route: 'affiliate', label: copy.nav.affiliate },
    { route: 'journal', label: copy.nav.journal },
    { route: 'about', label: copy.nav.about },
    { route: 'support', label: copy.nav.support },
  ];

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setCurrencyMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!currencyMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        currencyMenuRef.current &&
        !currencyMenuRef.current.contains(event.target as Node)
      ) {
        setCurrencyMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCurrencyMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [currencyMenuOpen]);

  const openMobileNav = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeMobileNav = () => {
    const dialog = mobileDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: PageRoute,
    shouldCloseMobile = false,
  ) => {
    e.preventDefault();
    if (shouldCloseMobile) {
      closeMobileNav();
    }
    navigate(target);
  };

  const handleSelectCurrency = (code: Currency) => {
    setCurrency(code);
    setCurrencyMenuOpen(false);
  };

  const handleMobileBackdropDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    backdropPressRef.current = e.target === mobileDialogRef.current;
  };

  const handleMobileBackdropUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (backdropPressRef.current && e.target === mobileDialogRef.current) {
      closeMobileNav();
    }
    backdropPressRef.current = false;
  };

  return (
    <>
      {/* Top 36px Utility & Slow Horizontal Marquee Promo Strip */}
      <div className="relative z-50 w-full h-9 bg-[#111318] dark:bg-[#161A22] text-[#F2F4F7] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 xl:px-8 flex items-center justify-between gap-3">
          <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#111318] dark:from-[#161A22] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#111318] dark:from-[#161A22] to-transparent"
            />

            <div className="promo-marquee-track flex w-max items-center">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex shrink-0 items-center gap-10 pr-10"
                >
                  {slides.map((slide) => {
                    const targetRoute = parseHashRoute(slide.href);
                    return (
                      <a
                        key={`${dupIdx}-${slide.text}`}
                        href={routeToHash(targetRoute)}
                        tabIndex={dupIdx === 1 ? -1 : undefined}
                        onClick={(e) => handleRouteClick(e, targetRoute)}
                        className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-[#F2F4F7] hover:text-[#FF5500] transition-colors whitespace-nowrap"
                      >
                        <Tag
                          size={12}
                          weight="fill"
                          className="text-[#FF5500] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{slide.text}</span>
                        <span className="font-mono-tech text-[11px] font-semibold text-[#FF6A1A] underline underline-offset-2">
                          {slide.cta}
                        </span>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Country/Currency + Language Controls in Top Utility Bar (Desktop) */}
          <div className="hidden md:flex items-center gap-2 shrink-0 border-l border-white/15 pl-3">
            <div ref={currencyMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setCurrencyMenuOpen((prev) => !prev)}
                aria-expanded={currencyMenuOpen}
                aria-haspopup="listbox"
                aria-label={lang === 'en' ? 'Select country and currency' : '选择国家与货币'}
                className="inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono-tech text-[11px] font-semibold text-[#F2F4F7] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RegionFlag code={activeCurrency.code} className="w-[17px] h-[12px]" />
                <span className="text-[#FF6A1A]">{activeCurrency.countryCode}</span>
                <span>
                  {activeCurrency.code} {activeCurrency.symbol}
                </span>
                <CaretDown
                  size={11}
                  weight="bold"
                  className={`text-[#A6B0BE] transition-transform ${currencyMenuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {currencyMenuOpen && (
                <div
                  role="listbox"
                  aria-label={lang === 'en' ? 'Country and currency options' : '国家与货币选项'}
                  className="absolute right-0 top-[calc(100%+6px)] z-50 w-56 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 text-[var(--ink-primary)] shadow-2xl"
                >
                  {CURRENCY_OPTIONS.map((opt) => {
                    const isSelected = opt.code === currency;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectCurrency(opt.code)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#FF5500]/12 font-semibold text-[#FF5500]'
                            : 'text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <RegionFlag code={opt.code} className="w-[18px] h-[12px]" />
                          <span>{opt.country[lang]}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px]">
                          <span>
                            {opt.code} {opt.symbol}
                          </span>
                          {isSelected && <Check size={12} weight="bold" aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch language to Chinese' : '切换语言为英文'}
              className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono-tech text-[11px] text-[#A6B0BE] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe size={13} weight="bold" className="text-[#FF6A1A]" aria-hidden="true" />
              <span className={lang === 'en' ? 'text-white font-bold' : ''}>EN</span>
              <span className="text-white/30">/</span>
              <span className={lang === 'zh' ? 'text-white font-bold' : ''}>中文</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 68px Sticky Header with Search, Account, Theme & Cart */}
      <header className="sticky top-0 z-40 h-[68px] w-full bg-[var(--header-glass)] backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 xl:px-8 flex items-center justify-between gap-2 lg:gap-4">
          <a
            href="#/"
            onClick={(e) => handleRouteClick(e, 'home')}
            aria-label="KORVA Home"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5500] rounded-sm"
          >
            <BrandMark variant="lockup" className="h-[19px] sm:h-[23px] w-auto" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex h-full items-center gap-4 xl:gap-6"
          >
            {navLinks.map((link) => {
              const isActive = route === link.route;
              return (
                <a
                  key={link.route}
                  href={routeToHash(link.route)}
                  onClick={(e) => handleRouteClick(e, link.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative h-full inline-flex items-center text-[13.5px] xl:text-[14px] font-bold tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#FF5500]'
                      : 'text-[var(--ink-primary)] hover:text-[var(--accent)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 36 }
                      }
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-[#FF5500]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label={lang === 'en' ? 'Search store (Cmd+K)' : '全站搜索 (Cmd+K)'}
              title={lang === 'en' ? 'Search (⌘K)' : '搜索 (⌘K)'}
              className="btn-tactile inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer shrink-0"
            >
              <MagnifyingGlass size={16} weight="bold" aria-hidden="true" />
              <span className="hidden xl:inline font-mono-tech text-[11px] text-[var(--ink-muted)]">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={openAccount}
              aria-label={
                user
                  ? `${lang === 'en' ? 'Account' : '会员账号'}: ${user.name}`
                  : lang === 'en'
                    ? 'Create account or sign in'
                    : '注册或登录账号'
              }
              title={
                user
                  ? user.name
                  : lang === 'en'
                    ? 'Account / Sign In'
                    : '账号 / 登录'
              }
              className="btn-tactile relative inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer shrink-0"
            >
              {user ? (
                <>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FF5500] font-mono-tech text-[10px] font-bold text-white">
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="hidden xl:inline max-w-[72px] truncate text-xs font-semibold">
                    {user.name.split(' ')[0]}
                  </span>
                </>
              ) : (
                <User size={16} weight="bold" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? copy.nav.themeToDark : copy.nav.themeToLight}
              title={theme === 'light' ? copy.nav.themeToDark : copy.nav.themeToLight}
              className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer shrink-0"
            >
              {theme === 'light' ? (
                <Moon size={16} weight="bold" aria-hidden="true" />
              ) : (
                <Sun size={16} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`${copy.nav.cart} (${totalCount})`}
              className="btn-tactile inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-sm font-bold text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag size={17} weight="bold" className="text-[var(--ink-primary)] shrink-0" aria-hidden="true" />
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md font-mono-tech text-[11px] font-semibold tabular-nums transition-colors ${
                  totalCount > 0
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)]'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={openMobileNav}
              aria-label={copy.nav.menuOpen}
              className="lg:hidden btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer shrink-0"
            >
              <List size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ScrollProgressRail />
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={mobileDialogRef}
        className="mobile-nav-dialog"
        aria-labelledby="mobile-nav-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onPointerDown={handleMobileBackdropDown}
        onPointerUp={handleMobileBackdropUp}
      >
        <div className="flex flex-col h-full w-full px-6 py-5 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
            <a
              href="#/"
              onClick={(e) => handleRouteClick(e, 'home', true)}
              className="flex items-center gap-2"
            >
              <BrandMark variant="lockup" className="h-[22px] w-auto" />
              <span id="mobile-nav-title" className="sr-only">
                KORVA Navigation
              </span>
            </a>
            <button
              type="button"
              onClick={closeMobileNav}
              aria-label={copy.nav.menuClose}
              className="btn-tactile inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)] cursor-pointer"
            >
              <X size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto py-3">
            {navLinks.map((link, idx) => {
              const isActive = route === link.route;
              return (
                <a
                  key={link.route}
                  href={routeToHash(link.route)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleRouteClick(e, link.route, true)}
                  className={`flex items-baseline justify-between py-2.5 border-b border-[var(--border-hairline)] text-lg font-display font-bold transition-colors ${
                    isActive
                      ? 'text-[#FF5500]'
                      : 'text-[var(--ink-primary)] hover:text-[#FF5500]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#FF5500]" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}

            {/* Mobile Country & Currency Switcher */}
            <div className="mt-4">
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {lang === 'en' ? 'Country & Currency' : '国家与货币'}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {CURRENCY_OPTIONS.map((opt) => {
                  const isSelected = opt.code === currency;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setCurrency(opt.code)}
                      className={`inline-flex items-center justify-center gap-1.5 cursor-pointer rounded-lg border px-2 py-2 font-mono-tech text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#FF5500] bg-[#FF5500]/12 text-[#FF5500]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      <RegionFlag code={opt.code} className="w-[16px] h-[11px]" />
                      <span>
                        {opt.countryCode} {opt.symbol}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="pt-4 border-t border-[var(--border-hairline)] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                closeMobileNav();
                openAccount();
              }}
              className="btn-tactile inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <User size={15} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
              <span>
                {user
                  ? user.name.split(' ')[0]
                  : lang === 'en'
                    ? 'Account'
                    : '注册 / 登录'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="btn-tactile inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-mono-tech font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <Globe size={15} className="text-[#FF5500]" aria-hidden="true" />
              <span>{lang === 'en' ? '切换中文' : 'Switch EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                closeMobileNav();
                openCart();
              }}
              className="btn-tactile col-span-2 inline-flex items-center justify-center gap-2 h-10 rounded-lg bg-[#FF5500] hover:bg-[var(--accent-hover)] text-sm font-semibold text-white cursor-pointer"
            >
              <ShoppingBag size={16} weight="bold" aria-hidden="true" />
              <span>
                {copy.nav.cart} ({totalCount})
              </span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
