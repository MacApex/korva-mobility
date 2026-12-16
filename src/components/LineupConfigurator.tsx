import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BellSimpleRinging,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  MagnifyingGlassPlus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from '@phosphor-icons/react';
import {
  BOX_CONTENTS,
  PRODUCT_MODELS,
  formatPrice,
  type ColorwayId,
  type ProductModel,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';
import { MagneticButton, SplitHeading } from './MotionPrimitives';

const MAGNIFIER_ZOOM = 2.8;
const LENS_FRACTION = 1 / MAGNIFIER_ZOOM;

const SPEC_KEYS: (keyof ProductModel['fullSpecs'])[] = [
  'range',
  'maxLoad',
  'climbing',
  'motorPower',
  'ridingSpeed',
  'towingSpeed',
  'cargoBase',
  'unfoldedSize',
  'foldedSize',
  'netWeight',
  'battery',
  'chargingTime',
  'waterproof',
];

export function LineupConfigurator() {
  const {
    lang,
    currency,
    addItem,
    selectedModelId: activeModelId,
    setSelectedModelId: setActiveModelId,
  } = useStore();
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();

  const [activeColorId, setActiveColorId] = useState<ColorwayId>('black');
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [noBattery, setNoBattery] = useState(false);
  const [specsExpanded, setSpecsExpanded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [reservedMono, setReservedMono] = useState(false);
  const addedTimerRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const zoomImgRef = useRef<HTMLDivElement | null>(null);

  const activeModel =
    PRODUCT_MODELS.find((m) => m.id === activeModelId) ?? PRODUCT_MODELS[0];

  const activeColorway =
    activeModel.colorways.find((c) => c.id === activeColorId) ??
    activeModel.colorways[0];

  const galleryViews = useMemo(
    () => [
      {
        id: `hero-${activeColorway.id}`,
        label: {
          en: copy.configurator.frontAngleLabel,
          zh: copy.configurator.frontAngleLabel,
        },
        image: activeColorway.image,
      },
      ...activeModel.galleryAngles,
    ],
    [activeColorway, activeModel.galleryAngles, copy.configurator.frontAngleLabel]
  );

  const safeAngleIdx = activeAngleIdx < galleryViews.length ? activeAngleIdx : 0;
  const activeView = galleryViews[safeAngleIdx] ?? galleryViews[0];

  const hasNoBatteryOption =
    activeModel.status === 'available' && Boolean(activeModel.noBatteryDiscountUsd);

  const effectivePriceUsd =
    hasNoBatteryOption && noBattery && activeModel.noBatteryDiscountUsd
      ? activeModel.priceUsd - activeModel.noBatteryDiscountUsd
      : activeModel.priceUsd;

  const effectiveCompareAtUsd =
    activeModel.compareAtUsd !== undefined
      ? hasNoBatteryOption && noBattery && activeModel.noBatteryDiscountUsd
        ? activeModel.compareAtUsd - activeModel.noBatteryDiscountUsd
        : activeModel.compareAtUsd
      : undefined;

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const handleSelectModel = (model: ProductModel) => {
    setActiveModelId(model.id);
    setActiveAngleIdx(0);
    setIsZooming(false);
    if (!model.colorways.some((c) => c.id === activeColorId)) {
      setActiveColorId(model.colorways[0].id);
    }
    if (!model.noBatteryDiscountUsd) {
      setNoBattery(false);
    }
    setJustAdded(false);
  };

  const handleSelectColor = (colorId: ColorwayId) => {
    setActiveColorId(colorId);
    setActiveAngleIdx(0);
    setIsZooming(false);
  };

  const handleStepAngle = (delta: number) => {
    setIsZooming(false);
    setActiveAngleIdx((prev) => (prev + delta + galleryViews.length) % galleryViews.length);
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const lensW = rect.width * LENS_FRACTION;
    const lensH = rect.height * LENS_FRACTION;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const lensX = Math.max(0, Math.min(rect.width - lensW, relX - lensW / 2));
    const lensY = Math.max(0, Math.min(rect.height - lensH, relY - lensH / 2));
    const lensXPct = lensX / rect.width;
    const lensYPct = lensY / rect.height;

    if (lensRef.current) {
      lensRef.current.style.transform = `translate3d(${lensX.toFixed(1)}px, ${lensY.toFixed(1)}px, 0)`;
    }
    if (zoomImgRef.current) {
      const tx = -(lensXPct * MAGNIFIER_ZOOM * 100);
      const ty = -(lensYPct * MAGNIFIER_ZOOM * 100);
      zoomImgRef.current.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${MAGNIFIER_ZOOM})`;
    }
    if (!isZooming) setIsZooming(true);
  };

  const handleStagePointerLeave = () => {
    setIsZooming(false);
  };

  const handleAddToCart = () => {
    const pkgLabel =
      hasNoBatteryOption && noBattery
        ? copy.configurator.noBatteryPkg
        : copy.configurator.standardPkg;

    const variant = `${activeColorway.name[lang]} / ${pkgLabel}`;
    const key = `${activeModel.id}-${activeColorway.id}-${noBattery ? 'nobat' : 'std'}`;

    addItem({
      key,
      name: activeModel.name,
      variant,
      priceUsd: effectivePriceUsd,
      image: activeColorway.image,
    });

    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  return (
    <section
      id="models"
      aria-labelledby="models-heading"
      className="pt-5 pb-10 sm:pt-7 sm:pb-12 px-5 sm:px-8 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Compact Single-Row Store Header: Heading + Model Tabs side-by-side */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SplitHeading
            as="h1"
            immediate
            id="models-heading"
            text={copy.configurator.heading}
            className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[var(--ink-primary)]"
          />

          {/* Model Selector Tabs */}
          <div
            role="tablist"
            aria-label="KORVA Models"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card"
          >
            {PRODUCT_MODELS.map((model) => {
              const isSelected = model.id === activeModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${model.id}`}
                  onClick={() => handleSelectModel(model)}
                  className={`relative px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeModelTabPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-lg bg-[#FF5500]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{model.name}</span>
                    {model.status === 'coming-soon' && (
                      <span
                        className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-black/25 text-white'
                            : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        Q2 27
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Flagship Configurator */}
        <div
          id={`panel-${activeModel.id}`}
          role="tabpanel"
          className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start"
        >
          {/* Left Multi-Angle Studio Stage + External Floating 2.8x Magnifier Popover */}
          <div className="lg:col-span-7 relative">
            <div className="relative">
              <div
                ref={stageRef}
                onPointerMove={handleStagePointerMove}
                onPointerLeave={handleStagePointerLeave}
                className={`group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#101318] border surface-card transition-colors ${
                  isZooming
                    ? 'border-[#FF5500]/75 cursor-crosshair'
                    : 'border-[var(--border-hairline)] cursor-zoom-in'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeModel.id}-${activeView.id}`}
                    src={activeView.image}
                    alt={`${activeModel.name} - ${activeView.label[lang]} (${activeColorway.name[lang]})`}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    draggable={false}
                    className="h-full w-full select-none object-cover object-center"
                  />
                </AnimatePresence>

                {/* Translucent Optical Reticle Lens Box inside source image */}
                <div
                  ref={lensRef}
                  aria-hidden="true"
                  style={{
                    width: `${(LENS_FRACTION * 100).toFixed(4)}%`,
                    height: `${(LENS_FRACTION * 100).toFixed(4)}%`,
                  }}
                  className={`pointer-events-none absolute top-0 left-0 z-10 rounded-lg border-[1.5px] border-[#FF5500] bg-white/[0.08] shadow-[0_0_0_9999px_rgba(8,10,14,0.28)] will-change-transform transition-opacity duration-150 ${
                    isZooming && !prefersReducedMotion ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* Precision corner ticks & center crosshair */}
                  <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-[#FF5500] rounded-tl-sm" />
                  <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-[#FF5500] rounded-tr-sm" />
                  <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-[#FF5500] rounded-bl-sm" />
                  <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#FF5500] rounded-br-sm" />
                  <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5500]/90" />
                </div>

                {/* Subtle Left/Right Angle Controls (pause zoom when hovered) */}
                {galleryViews.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={copy.configurator.prevAngle}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStepAngle(-1);
                      }}
                      onPointerEnter={() => setIsZooming(false)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-90 backdrop-blur-sm transition-all hover:border-[#FF5500] hover:bg-[#FF5500] hover:opacity-100"
                    >
                      <CaretLeft size={16} weight="bold" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={copy.configurator.nextAngle}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStepAngle(1);
                      }}
                      onPointerEnter={() => setIsZooming(false)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-90 backdrop-blur-sm transition-all hover:border-[#FF5500] hover:bg-[#FF5500] hover:opacity-100"
                    >
                      <CaretRight size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* External Floating Magnifier Popover Window (outside the product image box) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none hidden sm:block absolute z-40 left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[360px] lg:left-[calc(100%+20px)] lg:translate-x-0 lg:top-0 lg:w-[360px] xl:left-[calc(100%+28px)] xl:w-[460px] rounded-2xl overflow-hidden border border-[#FF5500]/55 bg-[#0D1015] shadow-[0_24px_60px_rgba(0,0,0,0.42)] transition-all duration-150 ${
                  isZooming && !prefersReducedMotion
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-[0.97]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#12161D] px-3.5 py-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech font-semibold text-white">
                    <MagnifyingGlassPlus size={13} weight="bold" className="text-[#FF5500]" />
                    <span>{copy.configurator.zoomActiveLabel}</span>
                  </span>
                  <span className="truncate font-mono-tech text-white/65">
                    {activeModel.name} · {activeView.label[lang]}
                  </span>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101318]">
                  <div
                    ref={zoomImgRef}
                    style={{ transformOrigin: '0 0' }}
                    className="h-full w-full will-change-transform"
                  >
                    <img
                      src={activeView.image}
                      alt=""
                      draggable={false}
                      className="h-full w-full select-none object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Angle Caption & Hover Zoom Cue Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
              <div className="flex items-center gap-2 font-mono-tech text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                  {String(safeAngleIdx + 1).padStart(2, '0')} / {String(galleryViews.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-sans font-medium text-[var(--ink-primary)]">
                  {activeView.label[lang]}
                </span>
              </div>
              <div
                className={`hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] transition-colors ${
                  isZooming ? 'text-[#FF5500] font-semibold' : 'text-[var(--ink-muted)]'
                }`}
              >
                <MagnifyingGlassPlus size={14} weight="bold" aria-hidden="true" />
                <span>{copy.configurator.hoverZoomHint}</span>
              </div>
            </div>

            {/* Multi-Angle Thumbnail Strip */}
            <div
              role="group"
              aria-label={lang === 'en' ? 'Product angle views' : '产品多角度视角'}
              className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2.5"
            >
              {galleryViews.map((view, idx) => {
                const isSelected = idx === safeAngleIdx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => {
                      setActiveAngleIdx(idx);
                      setIsZooming(false);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`${view.label[lang]} (${idx + 1}/${galleryViews.length})`}
                    className={`group/thumb flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer bg-[var(--bg-surface)] ${
                      isSelected
                        ? 'border-[#FF5500] ring-2 ring-[#FF5500]/30'
                        : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#101318]">
                      <img
                        src={view.image}
                        alt={view.label[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover/thumb:scale-105"
                      />
                    </div>
                    <span
                      className={`truncate px-2 py-1.5 text-[11px] font-medium ${
                        isSelected ? 'text-[#FF5500]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {view.label[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Configurator Controls */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="font-mono-tech text-xs font-semibold text-[#FF5500]">
              {activeModel.driveTag[lang]}
            </p>

            <div className="mt-1.5 flex items-baseline justify-between gap-4 flex-wrap">
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
                {activeModel.name}
              </h3>

              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold tabular-nums text-[var(--ink-primary)]">
                  {formatPrice(effectivePriceUsd, currency)}
                </span>
                {effectiveCompareAtUsd !== undefined && (
                  <span className="font-mono-tech text-sm tabular-nums text-[var(--ink-muted)] line-through">
                    {formatPrice(effectiveCompareAtUsd, currency)}
                  </span>
                )}
              </div>
            </div>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {activeModel.summary[lang]}
            </p>

            {/* Colorway Swatches */}
            <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tech text-[var(--ink-secondary)]">
                  {copy.configurator.colorLabel}
                </span>
                <span className="font-semibold text-[var(--ink-primary)]">
                  {activeColorway.name[lang]}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                {activeModel.colorways.map((color) => {
                  const isActive = color.id === activeColorway.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => handleSelectColor(color.id)}
                      aria-label={color.name[lang]}
                      aria-pressed={isActive}
                      className={`w-9 h-9 rounded-full border border-[var(--border-strong)] transition-transform cursor-pointer ${
                        isActive
                          ? 'ring-2 ring-[#FF5500] ring-offset-2 ring-offset-[var(--bg-canvas)] scale-105'
                          : 'hover:scale-105 opacity-85 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Package Toggle (Available models only) */}
            {hasNoBatteryOption && activeModel.noBatteryDiscountUsd && (
              <div className="mt-6">
                <p className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                  {copy.configurator.packageLabel}
                </p>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNoBattery(false)}
                    aria-pressed={!noBattery}
                    className={`btn-tactile text-left px-3.5 py-3 rounded-lg border cursor-pointer ${
                      !noBattery
                        ? 'bg-[var(--bg-surface)] border-[#FF5500] text-[var(--ink-primary)] surface-card'
                        : 'bg-[var(--bg-surface)]/70 border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span className="block text-xs font-semibold leading-snug">
                      {copy.configurator.standardPkg}
                    </span>
                    <span className="mt-1 block font-mono-tech text-[11px] text-[var(--ink-secondary)] tabular-nums">
                      {formatPrice(activeModel.priceUsd, currency)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNoBattery(true)}
                    aria-pressed={noBattery}
                    className={`btn-tactile text-left px-3.5 py-3 rounded-lg border cursor-pointer ${
                      noBattery
                        ? 'bg-[var(--bg-surface)] border-[#FF5500] text-[var(--ink-primary)] surface-card'
                        : 'bg-[var(--bg-surface)]/70 border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span className="block text-xs font-semibold leading-snug">
                      {copy.configurator.noBatteryPkg}
                    </span>
                    <span className="mt-1 block font-mono-tech text-[11px] font-semibold text-[#FF5500] tabular-nums">
                      -{formatPrice(activeModel.noBatteryDiscountUsd, currency)}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* 2x2 Key Spec Cards */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {activeModel.heroSpecs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card p-3.5"
                >
                  <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {spec.label[lang]}
                  </p>
                  <p className="mt-1 font-mono-tech text-xl font-semibold tabular-nums text-[var(--ink-primary)]">
                    {spec.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-snug">
                    {spec.note[lang]}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary CTA */}
            <div className="mt-6">
              {activeModel.status === 'available' ? (
                <MagneticButton className="w-full" strength={5}>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="btn-tactile w-full h-13 px-6 rounded-xl bg-[#FF5500] hover:bg-[var(--accent-hover)] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check size={19} weight="bold" aria-hidden="true" />
                        <span>{copy.configurator.addedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={19} weight="bold" aria-hidden="true" />
                        <span>
                          {copy.configurator.addToCart} · {formatPrice(effectivePriceUsd, currency)}
                        </span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              ) : (
                <MagneticButton className="w-full" strength={5}>
                  <button
                    type="button"
                    onClick={() => setReservedMono(true)}
                    aria-pressed={reservedMono}
                    className={`btn-tactile w-full h-13 px-6 rounded-xl font-semibold text-base inline-flex items-center justify-center gap-2.5 cursor-pointer border ${
                      reservedMono
                        ? 'bg-[var(--bg-surface)] border-[#FF5500] text-[var(--ink-primary)]'
                        : 'bg-[#FF5500] hover:bg-[var(--accent-hover)] border-transparent text-white'
                    }`}
                  >
                    {reservedMono ? (
                      <>
                        <CheckCircle size={19} weight="fill" className="text-[#FF5500]" aria-hidden="true" />
                        <span>{copy.configurator.reservedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <BellSimpleRinging size={19} weight="bold" aria-hidden="true" />
                        <span>
                          {copy.configurator.notifyBtn} ({copy.configurator.comingSoon})
                        </span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              )}
            </div>

            {/* Shipping & Warranty Micro-Icons */}
            <div className="mt-4 space-y-2 text-xs text-[var(--ink-secondary)]">
              <p className="flex items-center gap-2">
                <Truck size={15} className="text-[#FF5500] shrink-0" aria-hidden="true" />
                <span>{copy.configurator.freeShipping}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#FF5500] shrink-0" aria-hidden="true" />
                <span>{copy.configurator.warranty}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Collapsible 13-Spec Comparison Table + 8-Item Box Checklist */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setSpecsExpanded((prev) => !prev)}
            aria-expanded={specsExpanded}
            aria-controls="full-specs-disclosure"
            className="btn-tactile w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] border border-[var(--border-hairline)] surface-card text-left cursor-pointer"
          >
            <span className="font-display text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
              {specsExpanded
                ? copy.configurator.compareToggleClose
                : copy.configurator.compareToggleOpen}
            </span>
            <CaretDown
              size={18}
              weight="bold"
              className={`text-[#FF5500] shrink-0 transition-transform duration-200 ${
                specsExpanded ? 'rotate-180' : 'rotate-0'
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {specsExpanded && (
              <motion.div
                id="full-specs-disclosure"
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card p-5 sm:p-8">
                  <div className="overflow-x-auto -mx-2 px-2">
                    <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border-strong)]">
                          <th className="py-3.5 pr-4 font-mono-tech text-xs text-[var(--ink-muted)] w-[22%]">
                            {lang === 'en' ? 'Specification' : '核心参数'}
                          </th>
                          {PRODUCT_MODELS.map((model) => {
                            const isSelected = model.id === activeModel.id;
                            return (
                              <th
                                key={model.id}
                                className={`py-3.5 px-4 font-display text-sm font-semibold ${
                                  isSelected
                                    ? 'text-[#FF5500] bg-[#FF5500]/[0.06] rounded-t-lg'
                                    : 'text-[var(--ink-primary)]'
                                }`}
                              >
                                <div>{model.name}</div>
                                <div className="mt-0.5 font-mono-tech text-xs font-normal text-[var(--ink-secondary)] tabular-nums">
                                  {formatPrice(model.priceUsd, currency)}
                                </div>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {SPEC_KEYS.map((specKey) => (
                          <tr
                            key={specKey}
                            className="border-b border-[var(--border-hairline)] last:border-b-0"
                          >
                            <th
                              scope="row"
                              className="py-3 pr-4 font-medium text-[var(--ink-secondary)] text-xs sm:text-sm"
                            >
                              {copy.configurator.specLabels[specKey]}
                            </th>
                            {PRODUCT_MODELS.map((model) => {
                              const isSelected = model.id === activeModel.id;
                              return (
                                <td
                                  key={`${model.id}-${specKey}`}
                                  className={`py-3 px-4 font-mono-tech text-xs sm:text-[13px] tabular-nums ${
                                    isSelected
                                      ? 'text-[var(--ink-primary)] font-medium bg-[#FF5500]/[0.06]'
                                      : 'text-[var(--ink-secondary)]'
                                  }`}
                                >
                                  {model.fullSpecs[specKey]}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* 8-Item In-The-Box Checklist Grid */}
                  <div className="mt-8 pt-7 border-t border-[var(--border-hairline)]">
                    <h4 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                      {copy.configurator.boxTitle}
                    </h4>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {BOX_CONTENTS.map((item, idx) => (
                        <li
                          key={item.en}
                          className="flex items-start gap-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-3.5 py-3 text-xs sm:text-sm text-[var(--ink-secondary)]"
                        >
                          <Check
                            size={15}
                            weight="bold"
                            className="text-[#FF5500] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] mr-1.5">
                              0{idx + 1}
                            </span>
                            {item[lang]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
