import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useStore, type PageRoute } from './context/StoreContext';
import type { Lang } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  PageBanner,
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

type SubRoute = Exclude<PageRoute, 'home'>;

const SUBPAGE_META: Record<
  SubRoute,
  Record<Lang, { pageLabel: string; title: string; subtitle: string }>
> = {
  shop: {
    en: {
      pageLabel: 'Shop',
      title: 'Configure Your KORVA Chassis.',
      subtitle:
        'Compare all four electric riding wagons, swap cargo colorways, and pair modular camp and towing accessories.',
    },
    zh: {
      pageLabel: '选购装备',
      title: '定制你的 KORVA 电动底盘。',
      subtitle:
        '横向对比全系四款电动可骑行装备，自由切换车厢配色并搭配模块化露营与拖挂配件。',
    },
  },
  offers: {
    en: {
      pageLabel: 'Offers',
      title: 'Launch Season Bundles & Direct Savings.',
      subtitle:
        'Claim limited-time factory direct launch savings, complimentary modular storage gear, and regional warehouse free shipping.',
    },
    zh: {
      pageLabel: '限时礼遇',
      title: '首发季套装直降与原厂赠礼。',
      subtitle:
        '领取首发直降优惠码、免费模块化战术侧袋与五大海外仓免运费直发权益。',
    },
  },
  engineering: {
    en: {
      pageLabel: 'Engineering',
      title: 'Off-Road Mechanical Architecture.',
      subtitle:
        'Inspect our CNC 6061 aluminum scissor chassis, 16-spring coil suspension, interactive handlebar cockpit, and real-world terrain envelope.',
    },
    zh: {
      pageLabel: '工程架构',
      title: '越野级机械工程与底盘拆解。',
      subtitle:
        '深入检视 CNC 6061 航空铝剪式车架、16 弹簧独立避震、智能车把驾驶舱与全地形通过能力。',
    },
  },
  affiliate: {
    en: {
      pageLabel: 'Affiliate',
      title: 'Creator, Outfitter & Fleet Partnerships.',
      subtitle:
        'Earn 10% commission on every KORVA referral and request dedicated review units for outdoor channels and expedition guides.',
    },
    zh: {
      pageLabel: '合作伙伴',
      title: '户外创作者与全球经销伙伴计划。',
      subtitle:
        '每笔 KORVA 推荐订单享 10% 阶梯佣金，优质户外测评频道可申请官方实测样机。',
    },
  },
  journal: {
    en: {
      pageLabel: 'Journal',
      title: 'Field Dispatch & Engineering Notes.',
      subtitle:
        'Long-term load testing logs, trail range guides, and setup breakdowns from real expeditions.',
    },
    zh: {
      pageLabel: '户外日志',
      title: '实测报告与工程手记。',
      subtitle:
        '来自真实松林露营、海岸矶钓与满载长坡实测的深度装备手记与续航指南。',
    },
  },
  about: {
    en: {
      pageLabel: 'About',
      title: 'Built So Every Load Feels Lighter.',
      subtitle:
        'Why we engineered an electric riding chassis from the ground up, backed by five regional fulfillment hubs and independent global safety certifications.',
    },
    zh: {
      pageLabel: '关于 KORVA',
      title: '为减负而生，把体力留给风景。',
      subtitle:
        '了解我们为何从零构建工业级电动可骑行装备，以及覆盖全球五大海外仓与权威安全认证的交付体系。',
    },
  },
  support: {
    en: {
      pageLabel: 'Support',
      title: 'Direct Engineering Support & Manuals.',
      subtitle:
        'Find straight answers on climbing grade, LiFePO4 charging, regional delivery, official PDF manuals, or message our specialists directly.',
    },
    zh: {
      pageLabel: '支持与答疑',
      title: '官方工程支持与用户手册。',
      subtitle:
        '快速查阅爬坡、电池快充与海外仓时效解答、下载官方 PDF 说明书，或直接联系产品专员。',
    },
  },
};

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
            <PageBanner {...SUBPAGE_META.shop[lang]} />
            <LineupConfigurator />
            <AccessoriesGrid />
          </>
        );
      case 'offers':
        return (
          <>
            <PageBanner {...SUBPAGE_META.offers[lang]} />
            <PromoOfferBanner />
            <AccessoriesGrid />
          </>
        );
      case 'engineering':
        return (
          <>
            <PageBanner {...SUBPAGE_META.engineering[lang]} />
            <EngineeringShowcase />
            <CockpitInspector />
            <ScenariosAndTerrain />
          </>
        );
      case 'affiliate':
        return (
          <>
            <PageBanner {...SUBPAGE_META.affiliate[lang]} />
            <AffiliateProgramSection />
          </>
        );
      case 'journal':
        return (
          <>
            <PageBanner {...SUBPAGE_META.journal[lang]} />
            <FieldJournalSection />
          </>
        );
      case 'about':
        return (
          <>
            <PageBanner {...SUBPAGE_META.about[lang]} />
            <BrandStorySection />
            <ReviewsAndSafety />
          </>
        );
      case 'support':
        return (
          <>
            <PageBanner {...SUBPAGE_META.support[lang]} />
            <SupportSection />
            <ReviewsAndSafety />
          </>
        );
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
      <CartDrawer />
    </div>
  );
}

export default App;
