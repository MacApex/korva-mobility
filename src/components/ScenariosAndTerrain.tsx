import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle, Pause, Play, Prohibit, Warning } from '@phosphor-icons/react';
import { SCENARIOS, TERRAIN_GUIDE } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { SplitHeading } from './MotionPrimitives';

const LAZY_VIDEO_ATTR = {
  loading: 'lazy',
} as unknown as React.VideoHTMLAttributes<HTMLVideoElement>;

export function ScenariosAndTerrain() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed || !shouldLoadVideo) return;
    video.muted = true;

    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser policy; keep poster visible
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, shouldLoadVideo, videoFailed]);

  const togglePlayback = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="scenarios"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {copy.scenarios.eyebrow}
            </p>
            <SplitHeading
              as="h2"
              text={copy.scenarios.heading}
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
            />
          </div>
          <p className="max-w-md text-sm text-[var(--ink-secondary)]">
            {copy.scenarios.sub}
          </p>
        </div>

        <div
          ref={frameRef}
          className="mt-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_6px_24px_rgba(15,23,42,0.06)] dark:shadow-none"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#0B0D10]">
            {!videoFailed ? (
              <video
                ref={videoRef}
                {...LAZY_VIDEO_ATTR}
                src={shouldLoadVideo ? './media/ecosystem-reel.mp4' : undefined}
                autoPlay={isPlaying}
                loop
                muted
                playsInline
                preload={shouldLoadVideo ? 'auto' : 'none'}
                width={1280}
                height={720}
                poster="./media/scene-camping.jpg"
                onCanPlay={() => {
                  if (isPlaying && videoRef.current) {
                    videoRef.current.muted = true;
                    videoRef.current.play().catch(() => {});
                  }
                }}
                onError={() => {
                  if (shouldLoadVideo) setVideoFailed(true);
                }}
                className="block h-full w-full object-cover"
              />
            ) : (
              <img
                src="./media/scene-camping.jpg"
                alt={copy.scenarios.videoTitle}
                width={1920}
                height={1080}
                data-playing={isPlaying ? 'true' : 'false'}
                className="ambient-poster-motion block h-full w-full object-cover"
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:px-6">
            <span className="font-display text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
              {copy.scenarios.videoTitle}
            </span>
            <button
              type="button"
              onClick={togglePlayback}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? copy.hero.pauseVideo : copy.hero.playVideo}
              className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {isPlaying ? (
                <>
                  <Pause size={15} weight="fill" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Pause Reel' : '暂停播放'}</span>
                </>
              ) : (
                <>
                  <Play size={15} weight="fill" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Play Reel' : '继续播放'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {SCENARIOS.map((scenario) => (
            <article
              key={scenario.id}
              className={`group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none ${
                scenario.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#12151B]">
                <img
                  src={scenario.image}
                  alt={scenario.title[lang]}
                  loading="lazy"
                  width={1200}
                  height={750}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {scenario.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {scenario.summary[lang]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-8">
            <div className="flex items-center gap-3">
              <CheckCircle
                size={22}
                weight="fill"
                className="text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {copy.scenarios.bestTitle}
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-[var(--border-hairline)]">
              {TERRAIN_GUIDE.best.map((surface) => (
                <li
                  key={surface.en}
                  className="flex items-center gap-3 py-3.5 text-sm text-[var(--ink-primary)] first:pt-0 last:pb-0"
                >
                  <Check
                    size={16}
                    weight="bold"
                    className="shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{surface[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-8">
            <div className="flex items-center gap-3">
              <Warning
                size={22}
                weight="fill"
                className="text-[var(--ink-secondary)]"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {copy.scenarios.avoidTitle}
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-[var(--border-hairline)]">
              {TERRAIN_GUIDE.avoid.map((surface) => (
                <li
                  key={surface.en}
                  className="flex items-center gap-3 py-3.5 text-sm text-[var(--ink-secondary)] first:pt-0 last:pb-0"
                >
                  <Prohibit
                    size={16}
                    weight="bold"
                    className="shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <span>{surface[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
