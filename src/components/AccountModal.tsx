import { useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle,
  Globe,
  ShieldCheck,
  ShoppingBag,
  SignOut,
  UserCircle,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import { CURRENCY_OPTIONS, type Currency } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { RegionFlag } from './RegionFlag';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DIALOG_CLOSEDBY_ATTR = {
  closedby: 'any',
} as unknown as React.DialogHTMLAttributes<HTMLDialogElement>;

type AuthTab = 'register' | 'signin';

export function AccountModal() {
  const {
    lang,
    currency,
    setCurrency,
    user,
    registerAccount,
    signInAccount,
    signOutAccount,
    totalCount,
    openCart,
    accountDialogRef,
    closeAccount,
  } = useStore();

  const [tab, setTab] = useState<AuthTab>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [region, setRegion] = useState<Currency>(currency);
  const [error, setError] = useState<string | null>(null);
  const backdropPressRef = useRef(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (tab === 'register' && name.trim().length < 2) {
      setError(lang === 'en' ? 'Please enter your full name.' : '请输入您的姓名或昵称。');
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(lang === 'en' ? 'Please enter a valid email address.' : '请输入有效的电子邮箱地址。');
      return;
    }
    if (password.length < 6) {
      setError(
        lang === 'en'
          ? 'Password must be at least 6 characters.'
          : '密码长度至少为 6 位字符。',
      );
      return;
    }

    setError(null);
    if (tab === 'register') {
      registerAccount({ name, email, region });
    } else {
      signInAccount(email);
    }
    setPassword('');
  };

  const handleBackdropDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    backdropPressRef.current = e.target === accountDialogRef.current;
  };

  const handleBackdropUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (backdropPressRef.current && e.target === accountDialogRef.current) {
      closeAccount();
    }
    backdropPressRef.current = false;
  };

  const activeCurrencyMeta =
    CURRENCY_OPTIONS.find((item) => item.code === currency) ?? CURRENCY_OPTIONS[0];

  return (
    <dialog
      ref={accountDialogRef}
      {...DIALOG_CLOSEDBY_ATTR}
      onPointerDown={handleBackdropDown}
      onPointerUp={handleBackdropUp}
      aria-labelledby="account-modal-title"
      className="m-auto w-[min(94vw,460px)] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--ink-primary)] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <UserCircle size={22} weight="fill" className="text-[#FF5500]" aria-hidden="true" />
          <h2 id="account-modal-title" className="font-display text-lg font-bold text-[var(--ink-primary)]">
            {user
              ? lang === 'en'
                ? 'KORVA Member'
                : 'KORVA 会员中心'
              : tab === 'register'
                ? lang === 'en'
                  ? 'Create KORVA Account'
                  : '创建 KORVA 账号'
                : lang === 'en'
                  ? 'Sign In to KORVA'
                  : '登录 KORVA 账号'}
          </h2>
        </div>
        <button
          type="button"
          onClick={closeAccount}
          aria-label={lang === 'en' ? 'Close account dialog' : '关闭账号窗口'}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
        >
          <X size={16} weight="bold" aria-hidden="true" />
        </button>
      </div>

      {user ? (
        <div className="p-6 space-y-5">
          <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF5500] font-display text-base font-bold text-white">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-bold text-[var(--ink-primary)]">
                {user.name}
              </p>
              <p className="truncate font-mono-tech text-xs text-[var(--ink-secondary)]">
                {user.email}
              </p>
            </div>
            <CheckCircle size={20} weight="fill" className="shrink-0 text-emerald-500" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {lang === 'en' ? 'Active Region' : '结算货币区'}
              </p>
              <p className="mt-1 inline-flex items-center gap-2 font-mono-tech text-sm font-bold text-[var(--ink-primary)]">
                <RegionFlag code={activeCurrencyMeta.code} className="w-[18px] h-[12px]" />
                <span>
                  {activeCurrencyMeta.countryCode} · {activeCurrencyMeta.code} ({activeCurrencyMeta.symbol})
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {lang === 'en' ? 'Warranty Status' : '质保注册'}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#FF5500]">
                <ShieldCheck size={15} weight="fill" aria-hidden="true" />
                <span>{lang === 'en' ? 'Ready' : '可绑定整车'}</span>
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="account-region-select"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]"
            >
              <Globe size={14} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Billing Country & Currency' : '切换结算国家与货币'}</span>
            </label>
            <select
              id="account-region-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="mt-2 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink-primary)] focus:border-[#FF5500] focus:outline-none"
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.flag} {opt.country[lang]} ({opt.code} {opt.symbol})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                closeAccount();
                openCart();
              }}
              className="btn-tactile flex-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <ShoppingBag size={16} weight="bold" aria-hidden="true" />
              <span>
                {lang === 'en' ? `View Cart (${totalCount})` : `查看购物车 (${totalCount})`}
              </span>
            </button>
            <button
              type="button"
              onClick={signOutAccount}
              className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <SignOut size={16} weight="bold" aria-hidden="true" />
              <span>{lang === 'en' ? 'Sign Out' : '退出'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition-colors ${
                tab === 'register'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {lang === 'en' ? 'Create Account' : '注册新账号'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('signin');
                setError(null);
              }}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition-colors ${
                tab === 'signin'
                  ? 'bg-[#FF5500] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {lang === 'en' ? 'Sign In' : '账号登录'}
            </button>
          </div>

          <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
            {tab === 'register' && (
              <div>
                <label htmlFor="acc-name" className="block text-xs font-semibold text-[var(--ink-primary)]">
                  {lang === 'en' ? 'Full Name' : '姓名 / 昵称'}
                </label>
                <input
                  id="acc-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Alex Rivera' : '陈明'}
                  className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#FF5500] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="acc-email" className="block text-xs font-semibold text-[var(--ink-primary)]">
                {lang === 'en' ? 'Email Address' : '电子邮箱'}
              </label>
              <input
                id="acc-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@korva.example"
                className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#FF5500] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="acc-pass" className="block text-xs font-semibold text-[var(--ink-primary)]">
                {lang === 'en' ? 'Password' : '密码'}
              </label>
              <input
                id="acc-pass"
                type="password"
                autoComplete={tab === 'register' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#FF5500] focus:outline-none"
              />
            </div>

            {tab === 'register' && (
              <div>
                <label htmlFor="acc-region" className="block text-xs font-semibold text-[var(--ink-primary)]">
                  {lang === 'en' ? 'Country & Currency' : '国家/地区与结算货币'}
                </label>
                <select
                  id="acc-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as Currency)}
                  className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#FF5500] focus:outline-none"
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.country[lang]} ({opt.code} {opt.symbol})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {error && (
              <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[#FF5500]">
                <WarningCircle size={14} weight="fill" aria-hidden="true" />
                <span>{error}</span>
              </p>
            )}

            <button
              type="submit"
              className="btn-tactile w-full cursor-pointer rounded-xl bg-[#FF5500] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              {tab === 'register'
                ? lang === 'en'
                  ? 'Create Account & Save Currency'
                  : '立即创建账号并保存偏好'
                : lang === 'en'
                  ? 'Sign In'
                  : '立即登录'}
            </button>

            <p className="text-center text-[11px] text-[var(--ink-muted)]">
              {lang === 'en'
                ? 'Demo account stored locally in your browser for warranty & cart preferences.'
                : '演示账号仅保存在本地浏览器，用于同步结算货币与购物车偏好。'}
            </p>
          </form>
        </div>
      )}
    </dialog>
  );
}
