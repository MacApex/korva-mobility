import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Pause, Play } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { getCopy } from '../data/i18n';
import { MagneticButton, SplitHeading } from './MotionPrimitives';

export function Hero() {
  const { lang, navigate } = useStore();
  const copy = getCopy(lang);
  const prefersReducedMotion = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setIsPlaying(false);
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsPlaying(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    video.muted = true;
    if (video.readyState >= 2) {
      setVideoReady(true);
    }
    if (isPlaying) {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Autoplay blocked or media unavailable; poster remains visible cleanly.
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, videoFailed]);

  const togglePlayback = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      aria-label="KORVA R4 Hero"
      className="relative min-h-[calc(100dvh-104px)] w-full overflow-hidden flex items-end bg-[#111318] pt-14 sm:pt-20 pb-8 sm:pb-14 lg:pb-16"
    >
      {/* Background media layer: high-priority poster with ambient fallback + live mp4 reel */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="./media/hero-poster.jpg"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          data-playing={String(isPlaying && !videoReady)}
          className="ambient-poster-motion h-full w-full object-cover object-center"
        />

        {!videoFailed && (
          <video
            ref={videoRef}
            src="./media/hero-reel.mp4"
            autoPlay={isPlaying}
            loop
            muted
            playsInline
            preload="auto"
            width={1280}
            height={720}
            poster="./media/hero-poster.jpg"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => {
              setVideoReady(true);
              if (isPlaying && videoRef.current) {
                videoRef.current.muted = true;
                videoRef.current.play().catch(() => {});
              }
            }}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Lighter, cleaner atmospheric scrim so daylight video remains vivid while keeping white copy crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/76 via-[#0B0D10]/24 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/64 via-[#0B0D10]/18 to-transparent" />
      </div>

      {/* Foreground asymmetric bottom-left content + bottom-right playback toggle */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-8">
        <motion.div
          className="max-w-2xl"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A1A] drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
            {copy.hero.eyebrow}
          </p>

          <h1 className="mt-3.5 text-5xl md:text-7xl font-bold tracking-tight leading-[1.04] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
            <SplitHeading
              as="span"
              immediate
              text={copy.hero.titleLine1}
              className="inline"
            />
            <br />
            <SplitHeading
              as="span"
              immediate
              delay={0.14}
              text={copy.hero.titleLine2}
              className="inline"
            />
          </h1>

          <p className="mt-5 max-w-[46ch] text-base sm:text-lg leading-relaxed text-[#E8ECF2] drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]">
            {copy.hero.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <MagneticButton>
              <a
                href="#/shop"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('shop');
                }}
                className="btn-tactile inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-[#FF6A1A] text-sm sm:text-base font-semibold text-white whitespace-nowrap shadow-lg shadow-black/20"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </a>
            </MagneticButton>

            <a
              href="#/engineering"
              onClick={(e) => {
                e.preventDefault();
                navigate('engineering');
              }}
              className="btn-tactile inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/35 hover:bg-white/25 hover:border-white/60 text-sm sm:text-base font-semibold text-white whitespace-nowrap"
            >
              <span>{copy.hero.secondaryCta}</span>
            </a>
          </div>
        </motion.div>

        <div className="self-end shrink-0">
          <button
            type="button"
            onClick={togglePlayback}
            aria-pressed={!isPlaying}
            aria-label={isPlaying ? copy.hero.pauseVideo : copy.hero.playVideo}
            className="btn-tactile inline-flex items-center gap-2 h-10 px-3.5 rounded-lg bg-[#0B0D10]/65 backdrop-blur-md border border-white/25 hover:border-white/50 text-xs font-mono-tech text-white cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? (
              <Pause size={14} weight="fill" className="text-[#FF5500]" aria-hidden="true" />
            ) : (
              <Play size={14} weight="fill" className="text-[#FF5500]" aria-hidden="true" />
            )}
            <span>{isPlaying ? (lang === 'en' ? 'Pause' : '暂停') : lang === 'en' ? 'Play' : '播放'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
