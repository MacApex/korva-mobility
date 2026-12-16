import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import type { Currency, Lang } from '../data/catalog';

export type Theme = 'light' | 'dark';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'offers'
  | 'engineering'
  | 'affiliate'
  | 'journal'
  | 'about'
  | 'support';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'shop',
  'offers',
  'engineering',
  'affiliate',
  'journal',
  'about',
  'support',
]);

const ROUTE_ALIASES: Record<string, PageRoute> = {
  '': 'home',
  top: 'home',
  home: 'home',
  models: 'shop',
  accessories: 'shop',
  shop: 'shop',
  promo: 'offers',
  offers: 'offers',
  engineering: 'engineering',
  cockpit: 'engineering',
  scenarios: 'engineering',
  affiliate: 'affiliate',
  journal: 'journal',
  about: 'about',
  reviews: 'about',
  support: 'support',
};

const ROUTE_TITLES: Record<PageRoute, { en: string; zh: string }> = {
  home: {
    en: 'KORVA | Electric All-Terrain Riding Wagon',
    zh: 'KORVA | 全地形电动可骑行装备',
  },
  shop: {
    en: 'Shop | KORVA Electric Riding Wagons',
    zh: '选购车型与配件 | KORVA',
  },
  offers: {
    en: 'Launch Offers | KORVA',
    zh: '首发礼遇 | KORVA',
  },
  engineering: {
    en: 'Engineering & Cockpit | KORVA',
    zh: '核心工程与驾驶舱 | KORVA',
  },
  affiliate: {
    en: 'Affiliate Program | KORVA',
    zh: '创作者与渠道合作 | KORVA',
  },
  journal: {
    en: 'Field Journal | KORVA',
    zh: '户外实测志 | KORVA',
  },
  about: {
    en: 'About KORVA | Global Mobility Engineering',
    zh: '关于 KORVA | 品牌故事与全球仓',
  },
  support: {
    en: 'Support & FAQ | KORVA',
    zh: '答疑与技术支持 | KORVA',
  },
};

export function routeToHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split(/[?#]/)[0].trim().toLowerCase();
  if (VALID_ROUTES.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return ROUTE_ALIASES[cleaned] ?? 'home';
}

export interface CartItem {
  key: string;
  name: string;
  variant: string;
  priceUsd: number;
  qty: number;
  image: string;
}

interface StoreContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  route: PageRoute;
  navigate: (next: PageRoute) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  items: CartItem[];
  totalCount: number;
  subtotalUsd: number;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  cartDialogRef: React.RefObject<HTMLDialogElement | null>;
  openCart: () => void;
  closeCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem('korva-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  return parseHashRoute(window.location.hash);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [route, setRoute] = useState<PageRoute>(readInitialRoute);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [items, setItems] = useState<CartItem[]>([]);
  const cartDialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('korva-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments.
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0B0D10' : '#F6F7F9');
    }
  }, [theme]);

  useEffect(() => {
    document.title = ROUTE_TITLES[route][lang];
  }, [route, lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [route]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      if (cartDialogRef.current?.open) {
        cartDialogRef.current.close();
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    if (cartDialogRef.current?.open) {
      cartDialogRef.current.close();
    }
    const targetHash = routeToHash(next);
    setRoute(next);
    if (typeof window !== 'undefined') {
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'en' ? 'zh' : 'en';
      document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
      setCurrency(next === 'zh' ? 'CNY' : 'USD');
      return next;
    });
  }, []);

  const openCart = useCallback(() => {
    const dialog = cartDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeCart = useCallback(() => {
    const dialog = cartDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, 'qty'>) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.key === incoming.key);
        if (existing) {
          return prev.map((i) => (i.key === incoming.key ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...incoming, qty: 1 }];
      });
      openCart();
    },
    [openCart],
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotalUsd = items.reduce((sum, item) => sum + item.priceUsd * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        route,
        navigate,
        currency,
        setCurrency,
        items,
        totalCount,
        subtotalUsd,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        cartDialogRef,
        openCart,
        closeCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
