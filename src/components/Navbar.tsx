import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CaretLeft,
  CaretRight,
  Globe,
  List,
  Moon,
  ShoppingBag,
  Sun,
  Tag,
  X,
} from '@phosphor-icons/react';
import {
  parseHashRoute,
  routeToHash,
  useStore,
  type PageRoute,
} from '../context/StoreContext';
import { getCopy } from '../data/i18n';
import { BrandMark } from './BrandMark';
import { ScrollProgressRail } from './MotionPrimitives';

export function Navbar() {
  const { lang, toggleLang, theme, toggleTheme, route, navigate, totalCount, openCart } =
    useStore();
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();
  const slides = copy.promoBar.slides;

  const [promoIndex, setPromoIndex] = useState(0);
  const mobileDialogRef = useRef<HTMLDialogElement | null>(null);
  const backdropPressRef = useRef(false);

  const activeSlide = slides[promoIndex % slides.length];
  const activeSlideRoute = parseHashRoute(activeSlide.href);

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

  // Close mobile nav dialog if route changes externally (e.g., browser Back/Forward)
  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, [route]);

  const prevSlide = () => {
    setPromoIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setPromoIndex((prev) => (prev + 1) % slides.length);
  };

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
      {/* Top Promo Announcement Strip (36px) */}
      <div className="w-full h-9 bg-[#111318] dark:bg-[#161A22] text-[#F2F4F7] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 xl:px-8 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={copy.promoBar.prev}
            className="inline-flex items-center justify-center w-6 h-6 rounded text-[#A6B0BE] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
          </button>

          <a
            href={routeToHash(activeSlideRoute)}
            onClick={(e) => handleRouteClick(e, activeSlideRoute)}
            className="min-w-0 flex-1 flex items-center justify-center gap-2 text-xs font-medium text-[#F2F4F7] hover:text-[#FF5500] transition-colors"
          >
            <Tag size={13} weight="fill" className="text-[#FF5500] shrink-0 hidden sm:inline" aria-hidden="true" />
            <span className="truncate">{activeSlide.text}</span>
            <span className="hidden md:inline-flex shrink-0 font-mono-tech text-[11px] font-semibold text-[#FF6A1A] underline underline-offset-2">
              {activeSlide.cta}
            </span>
          </a>

          <button
            type="button"
            onClick={nextSlide}
            aria-label={copy.promoBar.next}
            className="inline-flex items-center justify-center w-6 h-6 rounded text-[#A6B0BE] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <CaretRight size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main 68px Sticky Header with Active Route Indicator & ScrollProgressRail */}
      <header className="sticky top-0 z-40 h-[68px] w-full bg-[var(--header-glass)] backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 xl:px-8 flex items-center justify-between gap-2 lg:gap-4">
          <a
            href="#/"
            onClick={(e) => handleRouteClick(e, 'home')}
            aria-label="KORVA Home"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5500] rounded-sm"
          >
            <BrandMark variant="lockup" className="h-[19px] sm:h-[24px] w-auto" />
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
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch language to Chinese' : '切换语言为英文'}
              className="btn-tactile inline-flex items-center gap-1.5 h-9 px-2 sm:px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-xs font-mono-tech text-[var(--ink-secondary)] cursor-pointer whitespace-nowrap"
            >
              <Globe
                size={15}
                weight="bold"
                className="text-[#FF5500] shrink-0 hidden sm:inline"
                aria-hidden="true"
              />
              <span className={lang === 'en' ? 'text-[var(--ink-primary)] font-bold' : 'text-[var(--ink-muted)]'}>
                EN
              </span>
              <span className="text-[var(--border-strong)]">/</span>
              <span className={lang === 'zh' ? 'text-[var(--ink-primary)] font-bold' : 'text-[var(--ink-muted)]'}>
                中文
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`${copy.nav.cart} (${totalCount})`}
              className="btn-tactile inline-flex items-center gap-1.5 sm:gap-2 h-9 px-2.5 sm:px-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-sm font-bold text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag size={17} weight="bold" className="text-[var(--ink-primary)] shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{copy.nav.cart}</span>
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

      <dialog
        ref={mobileDialogRef}
        className="mobile-nav-dialog"
        aria-labelledby="mobile-nav-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onPointerDown={handleMobileBackdropDown}
        onPointerUp={handleMobileBackdropUp}
      >
        <div className="flex flex-col h-full w-full px-6 py-5 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          <div className="flex items-center justify-between pb-5 border-b border-[var(--border-hairline)]">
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

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto py-4">
            {navLinks.map((link, idx) => {
              const isActive = route === link.route;
              return (
                <a
                  key={link.route}
                  href={routeToHash(link.route)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleRouteClick(e, link.route, true)}
                  className={`flex items-baseline justify-between py-3 border-b border-[var(--border-hairline)] text-xl font-display font-bold transition-colors ${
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
          </nav>

          <div className="pt-4 border-t border-[var(--border-hairline)] grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-tactile inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-sm font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon size={16} weight="bold" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Dark Mode' : '深色模式'}</span>
                </>
              ) : (
                <>
                  <Sun size={16} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Light Mode' : '浅色模式'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="btn-tactile inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-sm font-mono-tech font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              <Globe size={16} className="text-[#FF5500]" aria-hidden="true" />
              <span>{lang === 'en' ? '切换中文' : 'Switch EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                closeMobileNav();
                openCart();
              }}
              className="btn-tactile col-span-2 inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-[#FF5500] hover:bg-[var(--accent-hover)] text-sm font-semibold text-white cursor-pointer"
            >
              <ShoppingBag size={17} weight="bold" aria-hidden="true" />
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
