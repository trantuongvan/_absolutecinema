import { useState } from 'react';
import type { HeroSlide } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';
import { VideoPlayerModal } from './VideoPlayerModal';

interface MediaHeroBannerProps {
  slides: HeroSlide[];
}

export function MediaHeroBanner({ slides }: MediaHeroBannerProps) {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [watchlistIds, setWatchlistIds] = useState<Record<string, boolean>>({});
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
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

  const isSaved = Boolean(watchlistIds[current.id]);
  const isLiked = Boolean(likedIds[current.id]);
  const localizedDescription =
    t.mediaHero.slideDescriptions[current.id] ?? current.description;

  return (
    <>
      <section className="app-container mt-4 md:mt-6 xl:mt-[40px]">
        <div className="relative flex min-h-[468px] md:min-h-[640px] xl:min-h-[835px] flex-col justify-end gap-[30px] xl:gap-[50px] overflow-hidden rounded-[12px] border border-[#262626] px-6 pb-[20px] pt-[50px] md:px-10 xl:px-[50px]">
          {/* Backdrop Image + Bottom Dark Gradient */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <img
              src={current.backdropImage}
              alt={current.title}
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-transparent" />
          </div>

          {/* Center Title, Description & Action Buttons */}
          <div className="relative z-10 flex flex-col items-center gap-[20px] xl:gap-[30px] text-center">
            <div className="flex flex-col items-center gap-[4px] max-w-[1194px]">
              <h1 className="text-[24px] md:text-[32px] xl:text-[38px] font-bold leading-[1.5] text-white">
                {current.title}
              </h1>
              <p className="hidden md:block text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                {localizedDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-[12px] md:gap-[20px] w-full md:w-auto">
              <button
                type="button"
                onClick={() => setPlayerOpen(true)}
                className="flex w-full md:w-auto items-center justify-center gap-[4px] rounded-[8px] bg-[#e50000] px-[24px] py-[14px] text-[14px] xl:text-[18px] font-semibold leading-[1.53] text-white transition-colors hover:bg-[#cc0000]"
              >
                <img
                  src="/assets/figma/icons/a7f72.svg"
                  alt=""
                  className="size-6 xl:size-[28px]"
                />
                {t.mediaHero.playNow}
              </button>

              <div className="flex items-center gap-[8px] xl:gap-[10px]">
                <button
                  type="button"
                  aria-label={t.mediaHero.addWatchlist}
                  aria-pressed={isSaved}
                  onClick={() =>
                    setWatchlistIds((prev) => ({
                      ...prev,
                      [current.id]: !prev[current.id],
                    }))
                  }
                  className={`rounded-[8px] border p-3 xl:p-[14px] transition-colors ${
                    isSaved
                      ? 'border-[#e50000] bg-[#e50000]/20'
                      : 'border-[#262626] bg-[#0f0f0f] hover:bg-[#1a1a1a]'
                  }`}
                >
                  <img
                    src="/assets/figma/icons/9989b.svg"
                    alt={t.mediaHero.addWatchlist}
                    className="size-6 xl:size-[28px]"
                  />
                </button>

                <button
                  type="button"
                  aria-label={t.mediaHero.likeTitle}
                  aria-pressed={isLiked}
                  onClick={() =>
                    setLikedIds((prev) => ({
                      ...prev,
                      [current.id]: !prev[current.id],
                    }))
                  }
                  className={`rounded-[8px] border p-3 xl:p-[14px] transition-colors ${
                    isLiked
                      ? 'border-[#e50000] bg-[#e50000]/20'
                      : 'border-[#262626] bg-[#0f0f0f] hover:bg-[#1a1a1a]'
                  }`}
                >
                  <img
                    src="/assets/figma/icons/090f7.svg"
                    alt={t.mediaHero.likeTitle}
                    className="size-6 xl:size-[28px]"
                  />
                </button>

                <button
                  type="button"
                  aria-label={
                    muted ? t.mediaHero.unmutePreview : t.mediaHero.mutePreview
                  }
                  aria-pressed={!muted}
                  onClick={() => setMuted((m) => !m)}
                  className={`rounded-[8px] border p-3 xl:p-[14px] transition-colors ${
                    !muted
                      ? 'border-[#e50000] bg-[#e50000]/20'
                      : 'border-[#262626] bg-[#0f0f0f] hover:bg-[#1a1a1a]'
                  }`}
                >
                  <img
                    src="/assets/figma/icons/2c76d.svg"
                    alt="Audio"
                    className="size-6 xl:size-[28px]"
                  />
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
                className="flex items-center justify-center rounded-[8px] border border-[#1f1f1f] bg-[#0f0f0f] p-3 xl:p-[14px] transition-colors hover:bg-[#1a1a1a]"
              >
                <img
                  src="/assets/figma/icons/77158.svg"
                  alt=""
                  className="size-6 xl:size-[28px]"
                />
              </button>

              <div className="flex items-center gap-[3px] w-[81px]">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`${t.mediaHero.selectSlide} ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[4px] rounded-[100px] transition-all ${
                      idx === activeIndex
                        ? 'w-[23px] bg-[#e50000]'
                        : 'flex-1 bg-[#333333] hover:bg-[#555555]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t.mediaHero.nextSlide}
                className="flex items-center justify-center rounded-[8px] border border-[#1f1f1f] bg-[#0f0f0f] p-3 xl:p-[14px] transition-colors hover:bg-[#1a1a1a]"
              >
                <img
                  src="/assets/figma/icons/0ea37.svg"
                  alt=""
                  className="size-6 xl:size-[28px]"
                />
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
