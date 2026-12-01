import { useState } from 'react';
import type { HeroSlide } from '@shared/types';
import { useMediaActions } from '@/hooks/useMediaActions';
import { useI18n } from '@/i18n/LanguageContext';
import { VideoPlayerModal } from './VideoPlayerModal';

interface MediaHeroBannerProps {
  slides: HeroSlide[];
}

export function MediaHeroBanner({ slides }: MediaHeroBannerProps) {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const { isSaved, isLiked, toggleWatchlist, toggleLiked } = useMediaActions();
  const [muted, setMuted] = useState(true);
  const [playerOpen, setPlayerOpen] = useState(false);

  const isCarousel = slides.length > 1;
  const current = slides[activeIndex] ?? slides[0];

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((idx) => (idx <= 0 ? slides.length - 1 : idx - 1));
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx >= slides.length - 1 ? 0 : idx + 1));
  };

  const saved = isSaved(current.id);
  const liked = isLiked(current.id);
  const localizedDescription =
    t.mediaHero.slideDescriptions[current.id] ?? current.description;

  return (
    <>
      <section className="app-container mt-4 md:mt-6 xl:mt-[32px]">
        <div className="relative flex min-h-[440px] md:min-h-[540px] xl:min-h-[650px] flex-col justify-end gap-[26px] xl:gap-[38px] overflow-hidden rounded-[12px] border border-[#262626] px-6 pb-6 pt-12 md:px-10 md:pb-8 xl:px-[56px] xl:pb-10">
          {/* Backdrop Image + Dual Netflix Scrims */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src={current.backdropImage}
              alt={current.title}
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-transparent" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/45 to-transparent" />
          </div>

          {/* Billboard Content: Left-Aligned on Desktop, Centered on Mobile */}
          <div className="relative z-10 flex flex-col items-center text-center md:items-start md:text-left gap-[18px] xl:gap-[24px] max-w-[760px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ffc300]/30 bg-black/55 px-3 py-1 backdrop-blur-md">
              <span className="size-2 rounded-full bg-[#ffc300]" aria-hidden="true" />
              <span className="text-[11px] xl:text-[12px] font-bold uppercase tracking-wider text-[#ffc300]">
                {t.mediaHero.featuredBadge}
              </span>
            </div>

            <div className="flex flex-col items-center md:items-start gap-[8px]">
              <h1 className="text-[26px] md:text-[36px] xl:text-[46px] font-bold leading-[1.2] text-white">
                {current.title}
              </h1>
              <p className="hidden md:block text-[15px] xl:text-[17px] font-normal leading-[1.55] text-[#cccccc]">
                {localizedDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-[12px] md:gap-[16px] w-full md:w-auto">
              <button
                type="button"
                onClick={() => setPlayerOpen(true)}
                className="flex w-full md:w-auto items-center justify-center gap-[8px] rounded-[8px] bg-[#ffc300] px-[24px] py-[13px] text-[15px] xl:text-[17px] font-bold leading-[1.4] text-[#0f0f0f] transition-colors hover:bg-[#e6b000]"
              >
                <svg
                  className="size-5 xl:size-6 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.5 5.4a1 1 0 0 1 1.52-.85l11 6.6a1 1 0 0 1 0 1.7l-11 6.6A1 1 0 0 1 6.5 18.6V5.4z" />
                </svg>
                {t.mediaHero.playNow}
              </button>

              <div className="flex items-center gap-[8px] xl:gap-[10px]">
                <button
                  type="button"
                  aria-label={t.mediaHero.addWatchlist}
                  aria-pressed={saved}
                  onClick={() => toggleWatchlist(current.id)}
                  className={`flex items-center justify-center rounded-[8px] border p-3 xl:p-[13px] backdrop-blur-md transition-colors ${
                    saved
                      ? 'border-[#ffc300] bg-[#ffc300]/20 text-[#ffc300]'
                      : 'border-white/20 bg-black/45 text-white hover:border-white/40 hover:bg-black/65'
                  }`}
                >
                  {saved ? (
                    <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 12.5l4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 5v14M5 12h14"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  aria-label={t.mediaHero.likeTitle}
                  aria-pressed={liked}
                  onClick={() => toggleLiked(current.id)}
                  className={`flex items-center justify-center rounded-[8px] border p-3 xl:p-[13px] backdrop-blur-md transition-colors ${
                    liked
                      ? 'border-[#ffc300] bg-[#ffc300]/20 text-[#ffc300]'
                      : 'border-white/20 bg-black/45 text-white hover:border-white/40 hover:bg-black/65'
                  }`}
                >
                  <svg
                    className="size-5 xl:size-6"
                    viewBox="0 0 24 24"
                    fill={liked ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  >
                    <path
                      d="M7.5 11v8.5H4.5a1 1 0 0 1-1-1V12a1 1 0 0 1 1-1h3zm2.5 8.5h6.5a1.8 1.8 0 0 0 1.75-1.42l1.15-5.2A1.7 1.7 0 0 0 17.74 11H13.8l.65-3.65a1.3 1.3 0 0 0-2.46-.8L10 10.7v8.8z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label={
                    muted ? t.mediaHero.unmutePreview : t.mediaHero.mutePreview
                  }
                  aria-pressed={!muted}
                  onClick={() => setMuted((m) => !m)}
                  className={`flex items-center justify-center rounded-[8px] border p-3 xl:p-[13px] backdrop-blur-md transition-colors ${
                    !muted
                      ? 'border-[#ffc300] bg-[#ffc300]/20 text-[#ffc300]'
                      : 'border-white/20 bg-black/45 text-white hover:border-white/40 hover:bg-black/65'
                  }`}
                >
                  {muted ? (
                    <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M11 5L6 9H3v6h3l5 4V5zM22 9l-6 6M16 9l6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M11 5L6 9H3v6h3l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Carousel Arrows + Indicators (only when multiple slides) */}
          {isCarousel && (
            <div className="relative z-10 hidden md:flex items-center justify-between w-full">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.mediaHero.prevSlide}
                className="flex items-center justify-center rounded-[8px] border border-white/15 bg-black/50 p-2.5 xl:p-3 text-white backdrop-blur-md transition-colors hover:border-[#ffc300]/60 hover:text-[#ffc300]"
              >
                <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6L9 12L15 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="flex items-center gap-[4px] w-[96px]">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`${t.mediaHero.selectSlide} ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[4px] rounded-[100px] transition-all ${
                      idx === activeIndex
                        ? 'w-[28px] bg-[#ffc300]'
                        : 'flex-1 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t.mediaHero.nextSlide}
                className="flex items-center justify-center rounded-[8px] border border-white/15 bg-black/50 p-2.5 xl:p-3 text-white backdrop-blur-md transition-colors hover:border-[#ffc300]/60 hover:text-[#ffc300]"
              >
                <svg className="size-5 xl:size-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      <VideoPlayerModal
        open={playerOpen}
        title={current.title}
        videoUrl={current.trailerUrl}
        onClose={() => setPlayerOpen(false)}
      />
    </>
  );
}
