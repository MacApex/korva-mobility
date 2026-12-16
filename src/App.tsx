import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  HomeDirectoryGrid,
  PromoOfferBanner,
  BrandStorySection,
  AffiliateProgramSection,
  FieldJournalSection,
} from './components/CommercialSections';
import { CapabilityBento } from './components/CapabilityBento';
import { LineupConfigurator } from './components/LineupConfigurator';
import { EngineeringShowcase } from './components/EngineeringShowcase';
import { CockpitInspector } from './components/CockpitInspector';
import { ScenariosAndTerrain } from './components/ScenariosAndTerrain';
import { AccessoriesGrid } from './components/AccessoriesGrid';
import { ReviewsAndSafety } from './components/ReviewsAndSafety';
import { SupportSection, SiteFooter } from './components/SupportAndFooter';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';

function EngineeringTelemetryStrip() {
  const { lang } = useStore();
  const specs =
    lang === 'en'
      ? [
          { k: '3000W', v: 'Dual-Axle Peak' },
          { k: '16-Spring', v: 'Full Suspension' },
          { k: '26.5°', v: 'Max Grade' },
          { k: 'IPX5', v: 'Sealed Chassis' },
        ]
      : [
          { k: '3000W', v: '双驱峰值输出' },
          { k: '16 弹簧', v: '四轮全避震' },
          { k: '26.5°', v: '满载爬坡角' },
          { k: 'IPX5', v: '全天候密封' },
        ];

  return (
    <div className="border-b border-white/10 bg-[#0D1015] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            {lang === 'en' ? 'KORVA Mechanical Architecture' : 'KORVA 机械工程与驾驶舱架构'}
          </h1>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {specs.map((item) => (
            <div
              key={item.k}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
            >
              <p className="font-mono-tech text-sm font-bold text-[#FF6A1A] tabular-nums">
                {item.k}
              </p>
              <p className="text-[11px] text-[#A6B0BE]">{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function App() {
  const { lang, route } = useStore();
  const prefersReducedMotion = useReducedMotion();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return (
          <>
            <Hero />
            <CapabilityBento />
            <HomeDirectoryGrid />
            <ReviewsAndSafety />
          </>
        );
      case 'shop':
        return (
          <>
            <LineupConfigurator />
            <AccessoriesGrid />
          </>
        );
      case 'offers':
        return (
          <>
            <PromoOfferBanner />
            <AccessoriesGrid />
          </>
        );
      case 'engineering':
        return (
          <>
            <EngineeringTelemetryStrip />
            <EngineeringShowcase />
            <CockpitInspector />
            <ScenariosAndTerrain />
          </>
        );
      case 'affiliate':
        return <AffiliateProgramSection />;
      case 'journal':
        return <FieldJournalSection />;
      case 'about':
        return (
          <>
            <BrandStorySection />
            <ReviewsAndSafety />
          </>
        );
      case 'support':
        return <SupportSection />;
    }
  };

  return (
    <div
      id="top"
      className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {lang === 'zh' ? '跳至主要内容' : 'Skip to main content'}
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="min-h-[70dvh] outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
      <CartDrawer />
      <SearchModal />
      <AccountModal />
    </div>
  );
}

export default App;
