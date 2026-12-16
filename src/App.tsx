import { useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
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
import { SupportAndFooter } from './components/SupportAndFooter';
import { CartDrawer } from './components/CartDrawer';

export function App() {
  const { lang } = useStore();

  return (
    <div id="top" className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {lang === 'zh' ? '跳至主要内容' : 'Skip to main content'}
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <PromoOfferBanner />
        <CapabilityBento />
        <LineupConfigurator />
        <EngineeringShowcase />
        <CockpitInspector />
        <ScenariosAndTerrain />
        <AccessoriesGrid />
        <AffiliateProgramSection />
        <BrandStorySection />
        <FieldJournalSection />
        <ReviewsAndSafety />
        <SupportAndFooter />
      </main>

      <CartDrawer />
    </div>
  );
}

export default App;
