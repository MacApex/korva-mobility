import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  CaretRight,
  Check,
  CheckCircle,
  Clock,
  Copy,
  CreditCard,
  Gift,
  GlobeHemisphereWest,
  Handshake,
  House,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Timer,
  Truck,
  WarningCircle,
  Wrench,
  X,
} from '@phosphor-icons/react';
import { getCopy } from '../data/i18n';
import { useStore, type PageRoute } from '../context/StoreContext';
import {
  AnimatedCounter,
  MagneticButton,
  SplitHeading,
  SpotlightCard,
} from './MotionPrimitives';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DIALOG_CLOSEDBY_ATTR = {
  closedby: 'any',
} as unknown as React.DialogHTMLAttributes<HTMLDialogElement>;

const ASSURANCE_ICONS = [Truck, CalendarBlank, ShieldCheck, CreditCard] as const;

function routeHref(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export interface PageBannerProps {
  title: string;
  subtitle: string;
  pageLabel: string;
}

export function PageBanner({ title, subtitle, pageLabel }: PageBannerProps) {
  const { lang, navigate } = useStore();
  const copy = getCopy(lang);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate('home');
  };

  return (
    <section className="tech-grid-surface border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <nav
          aria-label={lang === 'en' ? 'Breadcrumb' : '页面导航'}
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]"
        >
          <a
            href={routeHref('home')}
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <House size={14} weight="bold" aria-hidden="true" />
            <span>{copy.nav.home}</span>
          </a>
          <CaretRight size={12} weight="bold" className="text-[var(--ink-muted)]" aria-hidden="true" />
          <span className="font-semibold text-[var(--accent)]" aria-current="page">
            {pageLabel}
          </span>
        </nav>

        <div className="mt-5 max-w-2xl">
          <SplitHeading
            as="h1"
            immediate
            text={title}
            className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[3rem] lg:leading-[1.08]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomeDirectoryGrid() {
  const { lang, navigate } = useStore();

  const tiles: {
    route: PageRoute;
    icon: typeof ShoppingBag;
    title: string;
    desc: string;
    cta: string;
  }[] =
    lang === 'en'
      ? [
          {
            route: 'shop',
            icon: ShoppingBag,
            title: 'Shop & Configure',
            desc: 'Compare KORVA R4, R2, Air, and Mono chassis with 13 specs and modular gear.',
            cta: 'Open Store',
          },
          {
            route: 'engineering',
            icon: Wrench,
            title: 'Engineering & Cockpit',
            desc: 'Inspect the 5 mechanical upgrades, interactive 2.4" OLED pins, and field reel.',
            cta: 'Explore Systems',
          },
          {
            route: 'offers',
            icon: Tag,
            title: 'Launch Offers',
            desc: 'Save $100 with code KORVA100 plus a complimentary $79 Modular Side Pocket.',
            cta: 'View Offers',
          },
          {
            route: 'journal',
            icon: BookOpen,
            title: 'Field Journal',
            desc: 'Overland loadouts, salt-air pier maintenance, and dual-battery range guides.',
            cta: 'Read Guides',
          },
        ]
      : [
          {
            route: 'shop',
            icon: ShoppingBag,
            title: '车型选购与定制',
            desc: '对比 KORVA R4、R2、Air 与 Mono 四大底盘参数及模块化户外配件。',
            cta: '进入商城',
          },
          {
            route: 'engineering',
            icon: Wrench,
            title: '核心工程与驾驶舱',
            desc: '拆解五项机械进化、2.4 寸 OLED 车把交互与全地形实战影像。',
            cta: '探索工程',
          },
          {
            route: 'offers',
            icon: Tag,
            title: '当季首发礼遇',
            desc: '使用优惠码 KORVA100 立减 $100，订购 R4 再赠价值 $79 战术侧袋。',
            cta: '查看优惠',
          },
          {
            route: 'journal',
            icon: BookOpen,
            title: '户外探索日志',
            desc: '阅读工程团队撰写的营地配重方案、海钓养护与双电续航指南。',
            cta: '阅读日志',
          },
        ];

  const handleTileClick = (target: PageRoute) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate(target);
  };

  return (
    <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <SplitHeading
            as="h2"
            text={lang === 'en' ? 'Explore every dimension of KORVA.' : '深入探索 KORVA 全系体验。'}
            className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          />
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {lang === 'en'
              ? 'Jump directly to chassis configuration, mechanical engineering, seasonal offers, or trail guides.'
              : '直达车型定制、底层工程拆解、首发礼遇活动或户外实战日志。'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <SpotlightCard
                key={tile.route}
                delay={idx * 0.06}
                className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-colors hover:border-[var(--accent)]/50 dark:shadow-none"
              >
                <a
                  href={routeHref(tile.route)}
                  onClick={handleTileClick(tile.route)}
                  className="relative z-20 flex h-full flex-col justify-between gap-6 p-6"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Icon size={20} weight="bold" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {tile.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {tile.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                    <span>{tile.cta}</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function getRemainingParts(totalSeconds: number) {
  const clamped = Math.max(0, totalSeconds);
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export function PromoOfferBanner() {
  const { lang, navigate } = useStore();
  const copy = getCopy(lang);

  // Rolling 3d 14h 42m 18s seasonal launch countdown
  const [secondsLeft, setSecondsLeft] = useState(3 * 86400 + 14 * 3600 + 42 * 60 + 18);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 3 * 86400 + 14 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    const code = copy.promo.code;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(code).catch(() => {
        // Fallback already handled by visual confirmation state
      });
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleConfigureClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate('shop');
  };

  const parts = getRemainingParts(secondsLeft);

  return (
    <section
      id="promo"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SpotlightCard
          as="div"
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_10px_34px_rgba(15,23,42,0.06)] dark:shadow-none sm:p-10 lg:p-12"
        >
          <div className="relative z-20 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)]">
                <Tag size={14} weight="fill" aria-hidden="true" />
                <span>{copy.promo.badge}</span>
              </div>

              <SplitHeading
                as="h2"
                text={copy.promo.heading}
                className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
              />

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                {copy.promo.sub}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <div className="inline-flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5">
                  <div>
                    <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {copy.promo.codeLabel}
                    </p>
                    <p className="font-mono-tech text-base font-bold text-[var(--ink-primary)]">
                      {copy.promo.code}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-live="polite"
                    className={`btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      copied
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={14} weight="bold" aria-hidden="true" />
                        <span>{copy.promo.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} weight="bold" aria-hidden="true" />
                        <span>{copy.promo.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                <MagneticButton>
                  <a
                    href={routeHref('shop')}
                    onClick={handleConfigureClick}
                    className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <span>{copy.promo.cta}</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </MagneticButton>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                  <Timer size={16} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                  <span>{copy.promo.countdownLabel}</span>
                </div>

                <div
                  className="mt-4 grid grid-cols-4 gap-2.5"
                  aria-label={copy.promo.countdownLabel}
                >
                  {(
                    [
                      ['days', parts.days],
                      ['hours', parts.hours],
                      ['mins', parts.mins],
                      ['secs', parts.secs],
                    ] as const
                  ).map(([unitKey, val]) => (
                    <div
                      key={unitKey}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-3 text-center"
                    >
                      <p className="font-mono-tech text-2xl font-bold text-[var(--ink-primary)] tabular-nums sm:text-3xl">
                        {val}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[var(--ink-muted)]">
                        {copy.promo.units[unitKey]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
                  <Gift size={20} weight="fill" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--accent)]">
                    {copy.promo.bundleTitle}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[var(--ink-primary)]">
                    {copy.promo.bundleItem}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {copy.promo.bundleNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.promo.assurances.map((item, idx) => {
              const Icon = ASSURANCE_ICONS[idx] ?? ShieldCheck;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Icon size={18} weight="bold" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

export function BrandStorySection() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  return (
    <section
      id="about"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <SplitHeading
            as="h2"
            text={copy.about.heading}
            className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {copy.about.sub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-8 lg:col-span-6">
            <p className="text-base leading-relaxed text-[var(--ink-primary)] sm:text-[17px]">
              {copy.about.body}
            </p>

            <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                <GlobeHemisphereWest
                  size={16}
                  weight="bold"
                  className="text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{copy.about.hubsLabel}</span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {copy.about.hubs.map((hub) => (
                  <span
                    key={hub}
                    className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-tech text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {hub}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            {copy.about.metrics.map((metric, idx) => (
              <SpotlightCard
                key={metric.label}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="relative z-20 shrink-0">
                  <AnimatedCounter
                    value={metric.value}
                    className="font-display text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-4xl"
                  />
                </div>
                <div className="relative z-20 mt-2 sm:mt-0 sm:flex-1">
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {metric.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {metric.note}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface PartnerErrors {
  name?: string;
  channel?: string;
  email?: string;
}

export function AffiliateProgramSection() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [channel, setChannel] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<PartnerErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: PartnerErrors = {};
    if (name.trim().length < 2) nextErrors.name = copy.affiliate.errName;
    if (channel.trim().length < 4) nextErrors.channel = copy.affiliate.errChannel;
    if (!EMAIL_PATTERN.test(email.trim())) nextErrors.email = copy.affiliate.errEmail;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="affiliate"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <SplitHeading
            as="h2"
            text={copy.affiliate.heading}
            className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {copy.affiliate.sub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.affiliate.tiers.map((tier, idx) => (
            <SpotlightCard
              key={tier.title}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-8"
            >
              <div className="relative z-20">
                <p className="font-display text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-4xl">
                  <AnimatedCounter value={tier.value} />
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {tier.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {tier.desc}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8">
          <MagneticButton>
            <button
              type="button"
              onClick={() => setIsFormOpen((prev) => !prev)}
              aria-expanded={isFormOpen}
              className="btn-tactile inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Handshake size={18} weight="bold" aria-hidden="true" />
              <span>{isFormOpen ? copy.affiliate.toggleClose : copy.affiliate.toggleOpen}</span>
            </button>
          </MagneticButton>

          {isFormOpen && (
            <div className="mt-6 max-w-2xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-none sm:p-8">
              {submitted ? (
                <div role="status" aria-live="polite" className="flex items-start gap-3">
                  <CheckCircle
                    size={26}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {copy.affiliate.successTitle}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {copy.affiliate.successBody}
                    </p>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="affiliate-name"
                        className="block text-sm font-medium text-[var(--ink-primary)]"
                      >
                        {copy.affiliate.nameLabel}
                      </label>
                      <input
                        id="affiliate-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={copy.affiliate.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'affiliate-name-err' : undefined}
                        className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="affiliate-name-err"
                          role="alert"
                          className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
                        >
                          <WarningCircle size={13} weight="fill" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="affiliate-email"
                        className="block text-sm font-medium text-[var(--ink-primary)]"
                      >
                        {copy.affiliate.emailLabel}
                      </label>
                      <input
                        id="affiliate-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={copy.affiliate.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'affiliate-email-err' : undefined}
                        className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="affiliate-email-err"
                          role="alert"
                          className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
                        >
                          <WarningCircle size={13} weight="fill" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="affiliate-channel"
                      className="block text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {copy.affiliate.channelLabel}
                    </label>
                    <input
                      id="affiliate-channel"
                      type="url"
                      value={channel}
                      onChange={(e) => {
                        setChannel(e.target.value);
                        if (errors.channel) setErrors((prev) => ({ ...prev, channel: undefined }));
                      }}
                      placeholder={copy.affiliate.channelPlaceholder}
                      aria-invalid={Boolean(errors.channel)}
                      aria-describedby={errors.channel ? 'affiliate-channel-err' : undefined}
                      className="mt-1.5 block w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.channel && (
                      <p
                        id="affiliate-channel-err"
                        role="alert"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
                      >
                        <WarningCircle size={13} weight="fill" aria-hidden="true" />
                        <span>{errors.channel}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <span>{copy.affiliate.submit}</span>
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function FieldJournalSection() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const backdropPressRef = useRef(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedArticle =
    copy.journal.articles.find((article) => article.id === selectedId) ?? null;

  const openArticle = (articleId: string) => {
    setSelectedId(articleId);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeArticle = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleBackdropDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    backdropPressRef.current = e.target === dialogRef.current;
  };

  const handleBackdropUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    if (backdropPressRef.current && e.target === dialogRef.current) {
      closeArticle();
    }
    backdropPressRef.current = false;
  };

  return (
    <section
      id="journal"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
            {copy.journal.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {copy.journal.sub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.journal.articles.map((article, idx) => (
            <SpotlightCard
              key={article.id}
              as="article"
              delay={idx * 0.08}
              className="group flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#12151B]">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  width={1200}
                  height={750}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="relative z-20 flex flex-1 flex-col justify-between gap-5 border-t border-[var(--border-hairline)] p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} weight="bold" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[var(--ink-primary)]">
                    {article.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <button
                    type="button"
                    onClick={() => openArticle(article.id)}
                    className="btn-tactile inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent)]"
                  >
                    <BookOpen size={16} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                    <span>{copy.journal.readMore}</span>
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        {...DIALOG_CLOSEDBY_ATTR}
        onPointerDown={handleBackdropDown}
        onPointerUp={handleBackdropUp}
        onClose={() => setSelectedId(null)}
        aria-labelledby="journal-dialog-title"
        className="m-auto max-h-[86dvh] w-[min(92vw,720px)] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-0 text-[var(--ink-primary)] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >
        {selectedArticle && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                <span className="font-semibold text-[var(--accent)]">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
              </div>
              <button
                type="button"
                onClick={closeArticle}
                aria-label={copy.journal.closeArticle}
                className="btn-tactile inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#12151B]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                width={1200}
                height={675}
                className="block h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="journal-dialog-title"
                className="font-display text-2xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-3xl"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {selectedArticle.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
