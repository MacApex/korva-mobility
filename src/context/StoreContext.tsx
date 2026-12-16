import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import type { Currency, Lang, ModelId } from '../data/catalog';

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

const VALID_CURRENCIES = new Set<Currency>(['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CNY']);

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

export interface UserAccount {
  name: string;
  email: string;
  region: Currency;
  createdAt: string;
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
  selectedModelId: ModelId;
  setSelectedModelId: (id: ModelId) => void;
  user: UserAccount | null;
  signInAccount: (email: string, name?: string) => void;
  registerAccount: (payload: { name: string; email: string; region: Currency }) => void;
  signOutAccount: () => void;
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
  searchDialogRef: React.RefObject<HTMLDialogElement | null>;
  openSearch: () => void;
  closeSearch: () => void;
  accountDialogRef: React.RefObject<HTMLDialogElement | null>;
  openAccount: () => void;
  closeAccount: () => void;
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

function readInitialCurrency(): Currency {
  if (typeof window === 'undefined') return 'USD';
  try {
    const saved = window.localStorage.getItem('korva-currency') as Currency | null;
    return saved && VALID_CURRENCIES.has(saved) ? saved : 'USD';
  } catch {
    return 'USD';
  }
}

function readInitialUser(): UserAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('korva-account');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserAccount>;
    if (typeof parsed.email === 'string' && typeof parsed.name === 'string') {
      return {
        name: parsed.name,
        email: parsed.email,
        region: parsed.region && VALID_CURRENCIES.has(parsed.region) ? parsed.region : 'USD',
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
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
  const [currency, setCurrencyState] = useState<Currency>(readInitialCurrency);
  const [selectedModelId, setSelectedModelId] = useState<ModelId>('gt3-4wd');
  const [user, setUser] = useState<UserAccount | null>(readInitialUser);
  const [items, setItems] = useState<CartItem[]>([]);

  const cartDialogRef = useRef<HTMLDialogElement | null>(null);
  const searchDialogRef = useRef<HTMLDialogElement | null>(null);
  const accountDialogRef = useRef<HTMLDialogElement | null>(null);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem('korva-currency', next);
    } catch {
      // Ignore storage errors
    }
  }, []);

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

  const closeAllModals = useCallback(() => {
    if (cartDialogRef.current?.open) cartDialogRef.current.close();
    if (searchDialogRef.current?.open) searchDialogRef.current.close();
    if (accountDialogRef.current?.open) accountDialogRef.current.close();
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      closeAllModals();
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [closeAllModals]);

  const openSearch = useCallback(() => {
    const dialog = searchDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeSearch = useCallback(() => {
    const dialog = searchDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  const openAccount = useCallback(() => {
    const dialog = accountDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeAccount = useCallback(() => {
    const dialog = accountDialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openSearch]);

  const navigate = useCallback(
    (next: PageRoute) => {
      closeAllModals();
      const targetHash = routeToHash(next);
      setRoute(next);
      if (typeof window !== 'undefined') {
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [closeAllModals],
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'en' ? 'zh' : 'en';
      document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
      return next;
    });
  }, []);

  const persistUser = useCallback((account: UserAccount | null) => {
    setUser(account);
    try {
      if (account) {
        window.localStorage.setItem('korva-account', JSON.stringify(account));
      } else {
        window.localStorage.removeItem('korva-account');
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const registerAccount = useCallback(
    (payload: { name: string; email: string; region: Currency }) => {
      const created: UserAccount = {
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        region: payload.region,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      persistUser(created);
      setCurrency(payload.region);
    },
    [persistUser, setCurrency],
  );

  const signInAccount = useCallback(
    (email: string, name?: string) => {
      const cleanedEmail = email.trim().toLowerCase();
      const inferredName =
        name?.trim() ||
        cleanedEmail
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (ch) => ch.toUpperCase());
      persistUser({
        name: inferredName || 'KORVA Member',
        email: cleanedEmail,
        region: currency,
        createdAt: new Date().toISOString().slice(0, 10),
      });
    },
    [currency, persistUser],
  );

  const signOutAccount = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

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
        selectedModelId,
        setSelectedModelId,
        user,
        signInAccount,
        registerAccount,
        signOutAccount,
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
        searchDialogRef,
        openSearch,
        closeSearch,
        accountDialogRef,
        openAccount,
        closeAccount,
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
