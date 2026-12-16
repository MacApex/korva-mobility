import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  Check,
  CheckCircle,
  Clock,
  Copy,
  CreditCard,
  Gift,
  GlobeHemisphereWest,
  Handshake,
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
            desc: 'Compare KORVA R4, R2, Air, and Mono chassis with multi-angle studio views.',
            cta: 'Open Store',
          },
          {
            route: 'engineering',
            icon: Wrench,
            title: 'Engineering & Cockpit',
            desc: 'Inspect 5 mechanical upgrades, interactive 2.4" OLED pins, and field video.',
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
            desc: '对比 KORVA R4、R2、Air 与 Mono 四大底盘，多视角细节放大选配。',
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
    <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <SplitHeading
            as="h2"
            text={lang === 'en' ? 'Explore every dimension of KORVA.' : '深入探索 KORVA 全系体验。'}
            className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          />
          <p className="text-sm text-[var(--ink-secondary)]">
            {lang === 'en'
              ? 'Jump directly to chassis configuration, engineering, offers, or guides.'
              : '一键直达选配商城、机械拆解、限时礼遇与户外日志。'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <SpotlightCard
                key={tile.route}
                delay={idx * 0.05}
                className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-colors hover:border-[var(--accent)]/50 dark:shadow-none"
              >
                <a
                  href={routeHref(tile.route)}
                  onClick={handleTileClick(tile.route)}
                  className="relative z-20 flex h-full flex-col justify-between gap-4 p-5"
                >
                  <div>
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Icon size={18} weight="bold" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)]">
                      {tile.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {tile.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    <span>{tile.cta}</span>
                    <ArrowRight
                      size={14}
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

/**
 * Offers Page Lead Section: High-Contrast Dark Obsidian Campaign Drop
 * Visually distinct from the bright Storefront and Editorial pages.
 */
export function PromoOfferBanner() {
  const { lang, navigate } = useStore();
  const copy = getCopy(lang);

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
      navigator.clipboard.writeText(code).catch(() => {});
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
    <section id="promo" className="bg-[var(--bg-canvas)] pt-6 pb-10 sm:pt-8 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116] p-6 text-white shadow-[0_20px_60px_rgba(11,13,16,0.22)] sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF5500]/20 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/40 bg-[#FF5500]/15 px-3 py-1 text-xs font-semibold text-[#FF7A38]">
                <Tag size={13} weight="fill" aria-hidden="true" />
                <span>{copy.promo.badge}</span>
              </div>

              <SplitHeading
                as="h1"
                immediate
                text={copy.promo.heading}
                className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.35rem] lg:leading-[1.12]"
              />

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
                {copy.promo.sub}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5">
                  <div>
                    <p className="text-[10px] font-medium text-[#98A4B3]">
                      {copy.promo.codeLabel}
                    </p>
                    <p className="font-mono-tech text-base font-bold text-white">
                      {copy.promo.code}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-live="polite"
                    className={`btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      copied
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : 'border-white/20 bg-white/10 text-white hover:border-[#FF5500] hover:bg-[#FF5500]'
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
                    className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <span>{copy.promo.cta}</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </MagneticButton>
              </div>
            </div>

            <div className="space-y-3.5 lg:col-span-5">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C2CBD6]">
                  <Timer size={15} weight="bold" className="text-[#FF6A1A]" aria-hidden="true" />
                  <span>{copy.promo.countdownLabel}</span>
                </div>

                <div
                  className="mt-3 grid grid-cols-4 gap-2"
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
                      className="rounded-lg border border-white/10 bg-[#151A22] px-2 py-2.5 text-center"
                    >
                      <p className="font-mono-tech text-xl font-bold text-white tabular-nums sm:text-2xl">
                        {val}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-[#98A4B3]">
                        {copy.promo.units[unitKey]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-[#FF5500]/35 bg-[#FF5500]/12 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5500] text-white">
                  <Gift size={20} weight="fill" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#FF7A38]">
                    {copy.promo.bundleTitle}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    {copy.promo.bundleItem}
                  </p>
                  <p className="mt-0.5 text-xs text-[#C2CBD6]">{copy.promo.bundleNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 lg:grid-cols-4">
            {copy.promo.assurances.map((item, idx) => {
              const Icon = ASSURANCE_ICONS[idx] ?? ShieldCheck;
              return (
                <div key={item.title} className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-[#FF6A1A]">
                    <Icon size={16} weight="bold" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#98A4B3]">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * About Page Lead Section: Photographic Widescreen Manifesto + Hubs & Metrics
 */
export function BrandStorySection() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  return (
    <section id="about" className="bg-[var(--bg-canvas)] pt-6 pb-10 sm:pt-8 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Cinematic Widescreen Photo Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0E1116]">
          <div className="aspect-[16/7] sm:aspect-[21/7] w-full overflow-hidden">
            <img
              src="./media/scene-camping.jpg"
              alt={copy.about.heading}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/35 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
            <SplitHeading
              as="h1"
              immediate
              text={copy.about.heading}
              className="max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
            />
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D8E0EA] sm:text-base">
              {copy.about.sub}
            </p>
          </div>
        </div>

        {/* Asymmetric Story + 3 Metric Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none lg:col-span-7">
            <p className="text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base">
              {copy.about.body}
            </p>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
                <GlobeHemisphereWest
                  size={16}
                  weight="bold"
                  className="text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{copy.about.hubsLabel}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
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

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {copy.about.metrics.map((metric, idx) => (
              <SpotlightCard
                key={metric.label}
                delay={idx * 0.06}
                className="flex items-center gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none"
              >
                <div className="relative z-20 w-20 shrink-0">
                  <AnimatedCounter
                    value={metric.value}
                    className="font-display text-2xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-3xl"
                  />
                </div>
                <div className="relative z-20 flex-1">
                  <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    {metric.label}
                  </h2>
                  <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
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

/**
 * Affiliate Page: Asymmetric 2-Column Split Workspace
 * Left: Commission Headline + Stacked Perks; Right: Directly Open Application Form above the fold.
 */
export function AffiliateProgramSection() {
  const { lang } = useStore();
  const copy = getCopy(lang);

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
    <section id="affiliate" className="bg-[var(--bg-canvas)] pt-6 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Pitch + 3 Compact Tier Rows */}
          <div className="lg:col-span-6">
            <SplitHeading
              as="h1"
              immediate
              text={copy.affiliate.heading}
              className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:leading-[1.1]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {copy.affiliate.sub}
            </p>

            <div className="mt-6 space-y-3">
              {copy.affiliate.tiers.map((tier, idx) => (
                <SpotlightCard
                  key={tier.title}
                  delay={idx * 0.06}
                  className="flex items-start gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-5"
                >
                  <div className="relative z-20 w-24 shrink-0">
                    <p className="font-display text-xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:text-2xl">
                      <AnimatedCounter value={tier.value} />
                    </p>
                  </div>
                  <div className="relative z-20 flex-1">
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {tier.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {tier.desc}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right Column: Always-Open Partner Application Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_6px_28px_rgba(15,23,42,0.06)] dark:shadow-none sm:p-8">
              <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5500]/12 text-[#FF5500]">
                  <Handshake size={20} weight="bold" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    {copy.affiliate.toggleOpen}
                  </h2>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {lang === 'en'
                      ? '2-day review for creators, outfitters & regional dealers.'
                      : '面向户外博主、测评频道与区域经销商，2 个工作日内审核。'}
                  </p>
                </div>
              </div>

              {submitted ? (
                <div role="status" aria-live="polite" className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                  <CheckCircle
                    size={26}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {copy.affiliate.successTitle}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {copy.affiliate.successBody}
                    </p>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="affiliate-name"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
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
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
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

                  <div>
                    <label
                      htmlFor="affiliate-channel"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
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

                  <MagneticButton className="w-full" strength={4}>
                    <button
                      type="submit"
                      className="btn-tactile inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                    >
                      <span>{copy.affiliate.submit}</span>
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </button>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Field Journal Page: Editorial Magazine Front-Page
 * 1-line Masthead -> Large 12-Col Horizontal Featured Lead Story -> 2-Col Sub Stories
 */
export function FieldJournalSection() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const backdropPressRef = useRef(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [leadArticle, ...secondaryArticles] = copy.journal.articles;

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
    <section id="journal" className="bg-[var(--bg-canvas)] pt-6 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Compact Magazine Masthead */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <SplitHeading
            as="h1"
            immediate
            text={copy.journal.heading}
            className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          />
          <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
            {lang === 'en'
              ? `0${copy.journal.articles.length} Field Dispatches`
              : `共 0${copy.journal.articles.length} 篇实测手记`}
          </span>
        </div>

        {/* Featured Lead Story (Full-Width Horizontal Editorial Hero) */}
        {leadArticle && (
          <SpotlightCard
            as="article"
            delay={0}
            className="group mt-6 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_6px_24px_rgba(15,23,42,0.06)] dark:shadow-none"
          >
            <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden bg-[#12151B] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
                <img
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  width={1200}
                  height={750}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                    <span className="rounded bg-[#FF5500]/12 px-2 py-0.5 font-semibold text-[#FF5500]">
                      {leadArticle.category}
                    </span>
                    <span>{leadArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} weight="bold" aria-hidden="true" />
                      {leadArticle.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-[var(--ink-primary)] sm:text-[1.75rem]">
                    {leadArticle.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => openArticle(leadArticle.id)}
                    className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    <BookOpen size={16} weight="bold" aria-hidden="true" />
                    <span>{copy.journal.readMore}</span>
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}

        {/* Secondary Stories (2-Column Editorial Grid) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryArticles.map((article, idx) => (
            <SpotlightCard
              key={article.id}
              as="article"
              delay={(idx + 1) * 0.06}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:flex-row"
            >
              <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#12151B] sm:aspect-auto sm:w-44 md:w-48">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative z-20 flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--ink-primary)]">
                    {article.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {article.excerpt}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => openArticle(article.id)}
                    className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent)]"
                  >
                    <BookOpen size={15} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                    <span>{copy.journal.readMore}</span>
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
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
