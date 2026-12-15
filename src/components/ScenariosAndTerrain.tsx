import { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle, Pause, Play, Prohibit, Warning } from '@phosphor-icons/react';
import { SCENARIOS, TERRAIN_GUIDE } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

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
      className="border-t border-white/[0.08] bg-[#0B0D10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#FF5500]">
            {copy.scenarios.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F2F4F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {copy.scenarios.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6B0BE] sm:text-lg">
            {copy.scenarios.sub}
          </p>
        </div>

        <div
          ref={frameRef}
          className="mt-12 overflow-hidden rounded-xl border border-white/[0.09] bg-[#12151B]"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#0D0F13]">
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] bg-[#12151B] px-5 py-4 sm:px-6">
            <span className="font-display text-sm font-medium text-[#F2F4F7] sm:text-base">
              {copy.scenarios.videoTitle}
            </span>
            <button
              type="button"
              onClick={togglePlayback}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? copy.hero.pauseVideo : copy.hero.playVideo}
              className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1C2028] px-3.5 py-2 text-xs font-medium text-[#F2F4F7] hover:border-[#FF5500] hover:text-[#FF5500]"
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
              className={`group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#12151B] ${
                scenario.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D0F13]">
                <img
                  src={scenario.image}
                  alt={scenario.title[lang]}
                  loading="lazy"
                  width={1200}
                  height={750}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between border-t border-white/[0.06] bg-[#12151B] p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F2F4F7]">
                    {scenario.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6B0BE]">
                    {scenario.summary[lang]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/[0.09] bg-[#12151B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CheckCircle size={22} weight="fill" className="text-emerald-400" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[#F2F4F7]">
                {copy.scenarios.bestTitle}
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-white/[0.07]">
              {TERRAIN_GUIDE.best.map((surface) => (
                <li
                  key={surface.en}
                  className="flex items-center gap-3 py-3.5 text-sm text-[#D6DAE2] first:pt-0 last:pb-0"
                >
                  <Check size={16} weight="bold" className="shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{surface[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/[0.09] bg-[#12151B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Warning size={22} weight="fill" className="text-[#A6B0BE]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[#F2F4F7]">
                {copy.scenarios.avoidTitle}
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-white/[0.07]">
              {TERRAIN_GUIDE.avoid.map((surface) => (
                <li
                  key={surface.en}
                  className="flex items-center gap-3 py-3.5 text-sm text-[#A6B0BE] first:pt-0 last:pb-0"
                >
                  <Prohibit size={16} weight="bold" className="shrink-0 text-[#7C8391]" aria-hidden="true" />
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
