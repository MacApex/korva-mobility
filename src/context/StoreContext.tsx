import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import type { Currency, Lang } from '../data/catalog';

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

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [items, setItems] = useState<CartItem[]>([]);
  const cartDialogRef = useRef<HTMLDialogElement | null>(null);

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
