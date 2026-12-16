import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowCounterClockwise,
  BellSimpleRinging,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  Compass,
  MagnifyingGlassPlus,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
} from '@phosphor-icons/react';
import {
  BATTERY_OPTIONS,
  BOX_CONTENTS,
  BUILD_PRESETS,
  COCKPIT_OPTIONS,
  CUSTOM_ADDON_OPTIONS,
  PRODUCT_MODELS,
  SUSPENSION_OPTIONS,
  formatPrice,
  type BatteryTierId,
  type BuildPreset,
  type BuildPresetId,
  type CockpitTierId,
  type ColorwayId,
  type CustomAddonId,
  type ProductModel,
  type SuspensionTierId,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';
import { MagneticButton, SplitHeading } from './MotionPrimitives';

const MAGNIFIER_ZOOM = 4.5;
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

const BASE_RANGE_MI: Record<ProductModel['id'], number> = {
  'gt3-4wd': 12.4,
  'gt3-2wd': 18.6,
  'gt-air': 18.6,
  'folio-7': 12.4,
};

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

  // Apple-style Guided Build-to-Order (BTO) States
  const [activePresetId, setActivePresetId] = useState<BuildPresetId | 'custom'>('standard');
  const [batteryTier, setBatteryTier] = useState<BatteryTierId>('std-1x');
  const [suspensionTier, setSuspensionTier] = useState<SuspensionTierId>('std-all-terrain');
  const [cockpitTier, setCockpitTier] = useState<CockpitTierId>('std-oled');
  const [selectedAddons, setSelectedAddons] = useState<CustomAddonId[]>([]);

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

  const isCustomizable = activeModel.status === 'available';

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
    [activeColorway, activeModel.galleryAngles, copy.configurator.frontAngleLabel],
  );

  const safeAngleIdx = activeAngleIdx < galleryViews.length ? activeAngleIdx : 0;
  const activeView = galleryViews[safeAngleIdx] ?? galleryViews[0];

  const activeBattery =
    BATTERY_OPTIONS.find((b) => b.id === batteryTier) ?? BATTERY_OPTIONS[0];
  const activeSuspension =
    SUSPENSION_OPTIONS.find((s) => s.id === suspensionTier) ?? SUSPENSION_OPTIONS[0];
  const activeCockpit =
    COCKPIT_OPTIONS.find((c) => c.id === cockpitTier) ?? COCKPIT_OPTIONS[0];
  const activeAddons = CUSTOM_ADDON_OPTIONS.filter((a) => selectedAddons.includes(a.id));

  // Scale battery no-battery discount accurately for KORVA Air (-$210 vs -$260)
  const batteryDeltaUsd = useMemo(() => {
    if (!isCustomizable) return 0;
    if (batteryTier === 'no-battery' && activeModel.noBatteryDiscountUsd) {
      return -activeModel.noBatteryDiscountUsd;
    }
    return activeBattery.deltaUsd;
  }, [activeBattery.deltaUsd, activeModel.noBatteryDiscountUsd, batteryTier, isCustomizable]);

  const addonsDeltaUsd = useMemo(
    () => (isCustomizable ? activeAddons.reduce((sum, item) => sum + item.deltaUsd, 0) : 0),
    [activeAddons, isCustomizable],
  );

  const upgradesDeltaUsd = isCustomizable
    ? batteryDeltaUsd + activeSuspension.deltaUsd + activeCockpit.deltaUsd + addonsDeltaUsd
    : 0;

  const effectivePriceUsd = activeModel.priceUsd + upgradesDeltaUsd;
  const effectiveCompareAtUsd =
    activeModel.compareAtUsd !== undefined
      ? activeModel.compareAtUsd + upgradesDeltaUsd
      : undefined;

  const estimatedRangeText = useMemo(() => {
    const baseMi = BASE_RANGE_MI[activeModel.id];
    const mult = isCustomizable ? (activeBattery.rangeMultiplier ?? 1) : 1;
    if (mult === 0) {
      return lang === 'en' ? 'Bring Your Own Pack' : '需自备电池包';
    }
    const mi = (baseMi * mult).toFixed(1);
    const km = Math.round(baseMi * mult * 1.609);
    return lang === 'en' ? `${mi} mi (${km} km)` : `${km} 公里 (${mi} mi)`;
  }, [activeBattery.rangeMultiplier, activeModel.id, isCustomizable, lang]);

  const isModifiedFromStandard =
    batteryTier !== 'std-1x' ||
    suspensionTier !== 'std-all-terrain' ||
    cockpitTier !== 'std-oled' ||
    selectedAddons.length > 0;

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const formatDelta = (deltaUsd: number) => {
    if (deltaUsd === 0) {
      return lang === 'en' ? 'Included' : '标配包含';
    }
    const absFormatted = formatPrice(Math.abs(deltaUsd), currency);
    return deltaUsd > 0 ? `+${absFormatted}` : `-${absFormatted}`;
  };

  const handleSelectModel = (model: ProductModel) => {
    setActiveModelId(model.id);
    setActiveAngleIdx(0);
    setIsZooming(false);
    if (!model.colorways.some((c) => c.id === activeColorId)) {
      setActiveColorId(model.colorways[0].id);
    }
    if (model.status !== 'available') {
      setActivePresetId('standard');
      setBatteryTier('std-1x');
      setSuspensionTier('std-all-terrain');
      setCockpitTier('std-oled');
      setSelectedAddons([]);
    }
    setJustAdded(false);
  };

  const handleSelectColor = (colorId: ColorwayId) => {
    setActiveColorId(colorId);
    setActiveAngleIdx(0);
    setIsZooming(false);
  };

  const handleApplyPreset = (preset: BuildPreset) => {
    setActivePresetId(preset.id);
    setBatteryTier(preset.battery);
    setSuspensionTier(preset.suspension);
    setCockpitTier(preset.cockpit);
    setSelectedAddons(preset.addons);
  };

  const handleToggleAddon = (addonId: CustomAddonId) => {
    setActivePresetId('custom');
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId],
    );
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
    const parts = [
      activeColorway.name[lang],
      activeBattery.name[lang],
      suspensionTier === 'pro-mud-coil' ? activeSuspension.name[lang] : null,
      cockpitTier !== 'std-oled' ? activeCockpit.name[lang] : null,
      activeAddons.length > 0
        ? lang === 'en'
          ? `+${activeAddons.length} Modular Add-on${activeAddons.length > 1 ? 's' : ''}`
          : `+${activeAddons.length} 项拓展模块`
        : null,
    ].filter(Boolean);

    const variant = parts.join(' · ');
    const addonKey = [...selectedAddons].sort().join(',');
    const key = `${activeModel.id}-${activeColorway.id}-${batteryTier}-${suspensionTier}-${cockpitTier}-${addonKey}`;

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

        {/* 2-Column Apple-Style Guided Configurator (Sticky Left Gallery + Step-by-Step Right BTO) */}
        <div
          id={`panel-${activeModel.id}`}
          role="tabpanel"
          className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start"
        >
          {/* Sticky Left Column: Multi-Angle Stage + 2.8x External Loupe + Live Custom Build Summary */}
          <div className="lg:col-span-6 lg:sticky lg:top-[84px] relative">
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
                  <span className="absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-[#FF5500] rounded-tl-sm" />
                  <span className="absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-[#FF5500] rounded-tr-sm" />
                  <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-[#FF5500] rounded-bl-sm" />
                  <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#FF5500] rounded-br-sm" />
                  <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5500]/90" />
                </div>

                {/* Left/Right Angle Controls */}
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
                className={`pointer-events-none hidden sm:block absolute z-40 left-1/2 -translate-x-1/2 top-[calc(100%+12px)] w-[260px] lg:left-[calc(100%+20px)] lg:translate-x-0 lg:top-0 lg:w-[290px] xl:w-[330px] rounded-2xl overflow-hidden border border-[#FF5500]/60 bg-[#0D1015] shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-150 ${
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
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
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
              className="mt-2.5 grid grid-cols-3 sm:grid-cols-6 gap-2"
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
                      className={`truncate px-1.5 py-1 text-[10.5px] font-medium ${
                        isSelected ? 'text-[#FF5500]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {view.label[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Configured Build Telemetry Summary (pinned cleanly under thumbnails) */}
            <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 surface-card">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                  <SlidersHorizontal size={14} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? `Your ${activeModel.name} Build` : `你的 ${activeModel.name} 定制清单`}
                  </span>
                </span>
                {isCustomizable && isModifiedFromStandard && (
                  <button
                    type="button"
                    onClick={() => handleApplyPreset(BUILD_PRESETS[0])}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[#FF5500]"
                  >
                    <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Reset' : '恢复标配'}</span>
                  </button>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div>
                  <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Peak Output' : '峰值功率'}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-xs font-bold text-[var(--ink-primary)] tabular-nums">
                    {activeModel.fullSpecs.motorPower}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Est. Range' : '预计续航'}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-xs font-bold text-[#FF5500] tabular-nums">
                    {estimatedRangeText}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Max Load' : '最大载重'}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-xs font-bold text-[var(--ink-primary)] tabular-nums">
                    {activeModel.heroSpecs[1]?.value ?? '661 lbs'}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Configured Total' : '定制总价'}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-xs font-bold text-[var(--ink-primary)] tabular-nums">
                    {formatPrice(effectivePriceUsd, currency)}
                  </p>
                </div>
              </div>

              {isCustomizable && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-2.5">
                  <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                    {activeColorway.name[lang]}
                  </span>
                  <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                    {activeBattery.name[lang]}
                  </span>
                  {suspensionTier === 'pro-mud-coil' && (
                    <span className="rounded-md bg-[#FF5500]/12 px-2 py-0.5 text-[11px] font-semibold text-[#FF5500]">
                      {lang === 'en' ? 'Pro Coils + Mud Tires' : '重装越野避震胎组'}
                    </span>
                  )}
                  {cockpitTier !== 'std-oled' && (
                    <span className="rounded-md bg-[#FF5500]/12 px-2 py-0.5 text-[11px] font-semibold text-[#FF5500]">
                      {cockpitTier === 'pro-touring'
                        ? lang === 'en'
                          ? 'Pro Touring Kit'
                          : '旗舰远行套件'
                        : lang === 'en'
                          ? 'Riding Seat Board'
                          : '骑行坐板'}
                    </span>
                  )}
                  {activeAddons.map((addon) => (
                    <span
                      key={addon.id}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] text-[var(--ink-primary)]"
                    >
                      + {addon.name[lang]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Apple-Style Guided Step-by-Step Hardware Configurator */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-baseline justify-between gap-3 flex-wrap">
              <div>
                <p className="font-mono-tech text-xs font-semibold text-[#FF5500]">
                  {activeModel.driveTag[lang]}
                </p>
                <h2 className="mt-0.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
                  {activeModel.name}
                </h2>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[var(--ink-primary)]">
                  {formatPrice(effectivePriceUsd, currency)}
                </span>
                {effectiveCompareAtUsd !== undefined && (
                  <span className="font-mono-tech text-xs sm:text-sm tabular-nums text-[var(--ink-muted)] line-through">
                    {formatPrice(effectiveCompareAtUsd, currency)}
                  </span>
                )}
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeModel.summary[lang]}
            </p>

            {/* Guided Quick-Build Scenario Presets (Apple-style Guidance) */}
            {isCustomizable && (
              <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                    <Compass size={14} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
                    <span>
                      {lang === 'en' ? 'Guided Build Presets' : '场景引导推荐方案（一键套用）'}
                    </span>
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                    {lang === 'en' ? 'Customize freely below' : '下方仍可逐项微调'}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {BUILD_PRESETS.map((preset) => {
                    const isSelected = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        aria-pressed={isSelected}
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-left transition-all ${
                          isSelected
                            ? 'border-[#FF5500] bg-[#FF5500]/10 text-[var(--ink-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <p className={`text-xs font-bold ${isSelected ? 'text-[#FF5500]' : 'text-[var(--ink-primary)]'}`}>
                          {preset.label[lang]}
                        </p>
                        <p className="mt-0.5 text-[10.5px] leading-snug text-[var(--ink-muted)]">
                          {preset.summary[lang]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 01: Cargo Colorway */}
            <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--ink-primary)]">
                  <span className="font-mono-tech text-[#FF5500] mr-1.5">01</span>
                  {copy.configurator.colorLabel}
                </span>
                <span className="font-semibold text-[var(--ink-secondary)]">
                  {activeColorway.name[lang]}
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-3">
                {activeModel.colorways.map((color) => {
                  const isActive = color.id === activeColorway.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => handleSelectColor(color.id)}
                      aria-label={color.name[lang]}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#FF5500] bg-[var(--bg-surface)] text-[var(--ink-primary)] ring-1 ring-[#FF5500]/30'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isCustomizable && (
              <>
                {/* Step 02: Power Core & Battery */}
                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                      <span className="font-mono-tech text-[#FF5500] mr-1.5">02</span>
                      {lang === 'en' ? 'Power Core & Battery' : '动力电池包（快拆热插拔）'}
                    </h3>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      {lang === 'en' ? 'Pick range for your trips' : '按出行天数选配续航'}
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-2">
                    {BATTERY_OPTIONS.map((opt) => {
                      const isSelected = batteryTier === opt.id;
                      const delta =
                        opt.id === 'no-battery' && activeModel.noBatteryDiscountUsd
                          ? -activeModel.noBatteryDiscountUsd
                          : opt.deltaUsd;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setBatteryTier(opt.id);
                            setActivePresetId('custom');
                          }}
                          aria-pressed={isSelected}
                          className={`btn-tactile w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            isSelected
                              ? 'border-[#FF5500] bg-[var(--bg-surface)] ring-1 ring-[#FF5500]/25 surface-card'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs sm:text-[13px] font-semibold text-[var(--ink-primary)]">
                                {opt.name[lang]}
                              </span>
                              {opt.badge && (
                                <span className="shrink-0 rounded bg-[#FF5500]/12 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#FF5500]">
                                  {opt.badge[lang]}
                                </span>
                              )}
                            </div>
                            <span
                              className={`shrink-0 font-mono-tech text-xs font-semibold tabular-nums ${
                                delta < 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : delta === 0
                                    ? 'text-[var(--ink-muted)]'
                                    : 'text-[var(--ink-primary)]'
                              }`}
                            >
                              {formatDelta(delta)}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">
                            {opt.guide[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 03: Suspension & Tires */}
                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                      <span className="font-mono-tech text-[#FF5500] mr-1.5">03</span>
                      {lang === 'en' ? 'Suspension & Tires' : '避震弹簧与全地形胎组'}
                    </h3>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      {lang === 'en' ? 'Match your terrain' : '按常见路况选配'}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SUSPENSION_OPTIONS.map((opt) => {
                      const isSelected = suspensionTier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSuspensionTier(opt.id);
                            setActivePresetId('custom');
                          }}
                          aria-pressed={isSelected}
                          className={`btn-tactile flex flex-col justify-between cursor-pointer rounded-xl border p-3 text-left transition-all ${
                            isSelected
                              ? 'border-[#FF5500] bg-[var(--bg-surface)] ring-1 ring-[#FF5500]/25 surface-card'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              {opt.badge ? (
                                <span className="rounded bg-[#FF5500]/12 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#FF5500]">
                                  {opt.badge[lang]}
                                </span>
                              ) : (
                                <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                                  {lang === 'en' ? 'Standard' : '原厂标配'}
                                </span>
                              )}
                              <span className="font-mono-tech text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
                                {formatDelta(opt.deltaUsd)}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                              {opt.name[lang]}
                            </p>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                            {opt.guide[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 04: Seating & Cockpit */}
                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                      <span className="font-mono-tech text-[#FF5500] mr-1.5">04</span>
                      {lang === 'en' ? 'Seating & Cockpit Kit' : '骑行坐板与仪表照明套件'}
                    </h3>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      {lang === 'en' ? 'Walk-assist or seated riding' : '拖行或坐姿骑行自由选配'}
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-2">
                    {COCKPIT_OPTIONS.map((opt) => {
                      const isSelected = cockpitTier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setCockpitTier(opt.id);
                            setActivePresetId('custom');
                          }}
                          aria-pressed={isSelected}
                          className={`btn-tactile w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            isSelected
                              ? 'border-[#FF5500] bg-[var(--bg-surface)] ring-1 ring-[#FF5500]/25 surface-card'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs sm:text-[13px] font-semibold text-[var(--ink-primary)]">
                                {opt.name[lang]}
                              </span>
                              {opt.badge && (
                                <span className="shrink-0 rounded bg-[#FF5500]/12 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#FF5500]">
                                  {opt.badge[lang]}
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 font-mono-tech text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
                              {formatDelta(opt.deltaUsd)}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">
                            {opt.guide[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 05: Modular Cargo Expansion (Multi-Select) */}
                <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                      <span className="font-mono-tech text-[#FF5500] mr-1.5">05</span>
                      {lang === 'en' ? 'Modular Cargo Expansion' : '拓展挂载模块（可多选）'}
                    </h3>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      {lang === 'en' ? 'Factory-fitted before dispatch' : '出厂预装同步直发'}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CUSTOM_ADDON_OPTIONS.map((addon) => {
                      const isChecked = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => handleToggleAddon(addon.id)}
                          aria-pressed={isChecked}
                          className={`btn-tactile flex items-start gap-2.5 cursor-pointer rounded-xl border p-3 text-left transition-all ${
                            isChecked
                              ? 'border-[#FF5500] bg-[var(--bg-surface)] ring-1 ring-[#FF5500]/25 surface-card'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              isChecked
                                ? 'border-[#FF5500] bg-[#FF5500] text-white'
                                : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                            }`}
                          >
                            {isChecked && <Check size={11} weight="bold" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-semibold leading-snug text-[var(--ink-primary)]">
                                {addon.name[lang]}
                              </span>
                              <span className="shrink-0 font-mono-tech text-[11px] font-semibold tabular-nums text-[#FF5500]">
                                {formatDelta(addon.deltaUsd)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                              {addon.guide[lang]}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Primary CTA + Total Summary */}
            <div className="mt-5 pt-4 border-t border-[var(--border-hairline)]">
              {isCustomizable ? (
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
                          {lang === 'en' ? 'Add Custom Build' : '将定制配置加入购物车'} ·{' '}
                          {formatPrice(effectivePriceUsd, currency)}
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

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--ink-secondary)]">
                <p className="flex items-center gap-1.5">
                  <Truck size={14} className="text-[#FF5500] shrink-0" aria-hidden="true" />
                  <span>{copy.configurator.freeShipping}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#FF5500] shrink-0" aria-hidden="true" />
                  <span>{copy.configurator.warranty}</span>
                </p>
              </div>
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
                <div className="mt-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] surface-card p-5 sm:p-7">
                  <div className="overflow-x-auto -mx-2 px-2">
                    <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border-strong)]">
                          <th className="py-3 pr-4 font-mono-tech text-xs text-[var(--ink-muted)] w-[22%]">
                            {lang === 'en' ? 'Specification' : '核心参数'}
                          </th>
                          {PRODUCT_MODELS.map((model) => {
                            const isSelected = model.id === activeModel.id;
                            return (
                              <th
                                key={model.id}
                                className={`py-3 px-4 font-display text-sm font-semibold ${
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
                              className="py-2.5 pr-4 font-medium text-[var(--ink-secondary)] text-xs sm:text-sm"
                            >
                              {copy.configurator.specLabels[specKey]}
                            </th>
                            {PRODUCT_MODELS.map((model) => {
                              const isSelected = model.id === activeModel.id;
                              return (
                                <td
                                  key={`${model.id}-${specKey}`}
                                  className={`py-2.5 px-4 font-mono-tech text-xs sm:text-[13px] tabular-nums ${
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
                  <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                    <h4 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                      {copy.configurator.boxTitle}
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {BOX_CONTENTS.map((item, idx) => (
                        <li
                          key={item.en}
                          className="flex items-start gap-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-3 py-2.5 text-xs sm:text-sm text-[var(--ink-secondary)]"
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
