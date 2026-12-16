import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  X,
} from '@phosphor-icons/react';
import { formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';

export function CartDrawer() {
  const {
    lang,
    currency,
    items,
    totalCount,
    subtotalUsd,
    updateQty,
    removeItem,
    clearCart,
    cartDialogRef,
    closeCart,
  } = useStore();
  const copy = getCopy(lang);

  const [checkoutDone, setCheckoutDone] = useState(false);
  const pointerDownOnBackdropRef = useRef(false);

  // Reset confirmation notice whenever new items are added to the cart
  useEffect(() => {
    if (items.length > 0 && checkoutDone) {
      setCheckoutDone(false);
    }
  }, [items.length, checkoutDone]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    pointerDownOnBackdropRef.current = e.target === cartDialogRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (pointerDownOnBackdropRef.current && e.target === cartDialogRef.current) {
      closeCart();
    }
    pointerDownOnBackdropRef.current = false;
  };

  const handleClose = () => {
    setCheckoutDone(false);
    closeCart();
  };

  const handleBrowseModels = () => {
    setCheckoutDone(false);
    closeCart();
    const modelsEl = document.getElementById('models');
    if (modelsEl) {
      modelsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSimulatedCheckout = () => {
    clearCart();
    setCheckoutDone(true);
  };

  return (
    <dialog
      ref={cartDialogRef}
      className="drawer-dialog"
      aria-labelledby="cart-drawer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClose={() => setCheckoutDone(false)}
    >
      <div className="flex flex-col h-full w-full bg-[var(--bg-surface)] text-[var(--ink-primary)]">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <h1
              id="cart-drawer-title"
              className="text-xl font-bold tracking-tight font-display text-[var(--ink-primary)]"
            >
              {copy.cart.title}
            </h1>
            <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-md bg-[var(--bg-elevated)] font-mono-tech text-xs font-semibold tabular-nums text-[var(--ink-secondary)]">
              {totalCount}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={copy.cart.close}
            className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkoutDone ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center text-[#FF5500]">
                <CheckCircle size={30} weight="fill" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                {lang === 'en' ? 'Order Summary Confirmed' : '模拟订单已确认'}
              </p>
              <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {copy.cart.checkoutDone}
              </p>
              <button
                type="button"
                onClick={handleBrowseModels}
                className="btn-tactile mt-7 px-5 py-3 rounded-lg bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-sm font-medium text-[var(--ink-primary)] cursor-pointer"
              >
                {copy.cart.browseBtn}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-muted)]">
                <ShoppingBag size={26} weight="regular" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-[var(--ink-primary)]">
                {copy.cart.emptyTitle}
              </p>
              <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {copy.cart.emptyBody}
              </p>
              <button
                type="button"
                onClick={handleBrowseModels}
                className="btn-tactile mt-7 px-6 py-3 rounded-lg bg-[#FF5500] hover:bg-[var(--accent-hover)] text-sm font-semibold text-white cursor-pointer"
              >
                {copy.cart.browseBtn}
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-16 rounded-lg object-cover bg-[#101318] border border-[var(--border-hairline)] shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)] line-clamp-2">
                          {item.variant}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`${copy.cart.remove}: ${item.name}`}
                        className="p-1.5 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash size={15} weight="regular" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label={lang === 'en' ? `Decrease quantity of ${item.name}` : `减少 ${item.name} 数量`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                        >
                          <Minus size={13} weight="bold" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono-tech text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label={lang === 'en' ? `Increase quantity of ${item.name}` : `增加 ${item.name} 数量`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                        >
                          <Plus size={13} weight="bold" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="font-mono-tech text-sm font-semibold tabular-nums text-[var(--ink-primary)]">
                        {formatPrice(item.priceUsd * item.qty, currency)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] shrink-0 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-secondary)]">{copy.cart.shipping}</span>
                <span className="font-mono-tech text-xs font-semibold text-[#FF5500]">
                  {copy.cart.free}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)]">
                <span className="font-semibold text-[var(--ink-primary)]">{copy.cart.subtotal}</span>
                <span className="font-display text-xl font-bold tabular-nums text-[var(--ink-primary)]">
                  {formatPrice(subtotalUsd, currency)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulatedCheckout}
              className="btn-tactile w-full h-12 px-5 rounded-xl bg-[#FF5500] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm cursor-pointer"
            >
              {copy.cart.checkout}
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
