import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MediaCardItem } from '@shared/types';
import { CategoryCard } from '@/components/CategoryCard';
import { DevicesSection } from '@/components/DevicesSection';
import { FaqSection } from '@/components/FaqSection';
import { MediaCard } from '@/components/MediaCard';
import { NetflixRow } from '@/components/NetflixRow';
import { PricingSection } from '@/components/PricingSection';
import { VideoPlayerModal } from '@/components/VideoPlayerModal';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';
import { subscriptionApi } from '@/services/api/subscription.api';
import { supportApi } from '@/services/api/support.api';
import { HOME_OVERLAY_TEXTURE } from '@/services/mock/home.mock';

export function HomePage() {
  const { t } = useI18n();
  const homeData = useAsyncData(() => catalogApi.getHome(), []);
  const catalogData = useAsyncData(() => catalogApi.getMoviesAndShows(), []);
  const devicesData = useAsyncData(() => supportApi.getDevices(), []);
  const faqData = useAsyncData(() => supportApi.getFaqs(), []);
  const plansData = useAsyncData(() => subscriptionApi.getPlans(), []);

  const [playerTarget, setPlayerTarget] = useState<{
    title: string;
    videoUrl?: string;
  } | null>(null);

  const mustWatchCombined = useMemo(() => {
    const movies = catalogData.data?.movies.mustWatch ?? [];
    const shows = catalogData.data?.shows.mustWatch ?? [];
    const interleaved: MediaCardItem[] = [];
    const seen = new Set<string>();
    const maxLen = Math.max(movies.length, shows.length);

    for (let i = 0; i < maxLen; i += 1) {
      for (const candidate of [movies[i], shows[i]]) {
        if (!candidate) continue;
        const key = `${candidate.mediaType}-${candidate.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        interleaved.push(candidate);
      }
    }
    return interleaved;
  }, [catalogData.data]);

  const handlePlayCard = async (item: MediaCardItem) => {
    try {
      const detail = await catalogApi.getMediaDetail(item.mediaType, item.id);
      setPlayerTarget({ title: detail.title, videoUrl: detail.trailerUrl });
    } catch {
      setPlayerTarget({ title: item.title });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full">
        <div className="relative h-[500px] md:h-[680px] xl:h-[860px] w-full overflow-hidden">
          {/* 4x9 Animated Poster Marquee Wall */}
          <div className="flex h-full w-full flex-col gap-[12px] md:gap-[20px]">
            {(homeData.data?.heroPosterRows ?? []).map((row, rIdx) => (
              <div key={rIdx} className="flex-1 min-h-0 overflow-hidden w-full">
                <div
                  className={`flex h-full w-max ${
                    rIdx % 2 === 0
                      ? 'animate-hero-marquee-left'
                      : 'animate-hero-marquee-right'
                  }`}
                >
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      className="flex h-full shrink-0 gap-[12px] pr-[12px] md:gap-[20px] md:pr-[20px]"
                    >
                      {row.map((src, cIdx) => (
                        <div
                          key={`${dup}-${cIdx}`}
                          className="relative h-full w-[125px] md:w-[170px] xl:w-[196px] shrink-0 overflow-hidden rounded-[12px]"
                        >
                          <img
                            src={src}
                            alt=""
                            className="size-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Overlay Texture */}
          <img
            src={HOME_OVERLAY_TEXTURE}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full object-cover mix-blend-overlay opacity-50"
          />

          {/* Top & Bottom Fade Out */}
          <div
            aria-hidden
            className="hero-top-fade pointer-events-none absolute inset-x-0 top-0 h-[340px] md:h-[460px] xl:h-[581px]"
          />
          <div
            aria-hidden
            className="hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-[340px] md:h-[460px] xl:h-[581px]"
          />

          {/* Center Brand Emblem Watermark */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <img
              src="/assets/brand/logo-icon-blur.svg"
              alt=""
              className="h-[220px] md:h-[340px] xl:h-[470px] w-auto object-contain opacity-90"
            />
          </div>
        </div>

        {/* Overlapping Hero Text & CTA */}
        <div className="app-container relative z-10 -mt-[64px] flex flex-col items-center gap-[30px] xl:gap-[50px] text-center">
          <div className="flex flex-col items-center gap-[10px] xl:gap-[14px] max-w-[1096px]">
            <h1 className="text-[28px] md:text-[42px] xl:text-[58px] font-bold leading-[1.5] text-white">
              {t.hero.title}
            </h1>
            <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
              {t.hero.description}
            </p>
          </div>

          <Link
            to="/movies-and-shows"
            className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#ffc300] px-[24px] py-[14px] xl:py-[18px] text-[14px] xl:text-[18px] font-bold leading-[1.5] text-[#0f0f0f] whitespace-nowrap transition-colors hover:bg-[#e6b000]"
          >
            <svg
              className="size-5 xl:size-6 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.5 5.4a1 1 0 0 1 1.52-.85l11 6.6a1 1 0 0 1 0 1.7l-11 6.6A1 1 0 0 1 6.5 18.6V5.4z" />
            </svg>
            {t.hero.cta}
          </Link>
        </div>
      </section>

      {/* Netflix-Inspired Movie & Category Rails */}
      <div className="app-container mt-[64px] md:mt-[96px] xl:mt-[120px] flex flex-col gap-10 md:gap-12 xl:gap-14">
        {catalogData.data && (
          <>
            <NetflixRow
              title={t.home.trendingTitle}
              accentBadge={t.mediaCard.top10Badge}
              exploreTo="/movies-and-shows#movies-trending"
              exploreLabel={t.home.exploreAll}
            >
              {catalogData.data.movies.trending.map((item, idx) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  rank={idx + 1}
                  onPlay={handlePlayCard}
                />
              ))}
            </NetflixRow>

            <NetflixRow
              title={t.home.mustWatchTitle}
              exploreTo="/movies-and-shows"
              exploreLabel={t.home.exploreAll}
            >
              {mustWatchCombined.map((item) => (
                <MediaCard
                  key={`${item.mediaType}-${item.id}`}
                  item={item}
                  onPlay={handlePlayCard}
                />
              ))}
            </NetflixRow>
          </>
        )}

        <NetflixRow
          id="categories"
          title={t.home.categoriesTitle}
          subtitle={t.home.categoriesSubtitle}
          exploreTo="/movies-and-shows#movies-genres"
          exploreLabel={t.home.exploreAll}
        >
          {(homeData.data?.categories ?? []).map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </NetflixRow>
      </div>

      {/* Devices Section */}
      <DevicesSection devices={devicesData.data ?? []} />

      {/* FAQ Section */}
      {faqData.data && <FaqSection items={faqData.data} />}

      {/* Pricing Section */}
      <div className="mt-[80px] md:mt-[120px] xl:mt-[150px]">
        <PricingSection plans={plansData.data ?? []} headingSize="home" />
      </div>

      <VideoPlayerModal
        open={Boolean(playerTarget)}
        title={playerTarget?.title ?? ''}
        videoUrl={playerTarget?.videoUrl}
        onClose={() => setPlayerTarget(null)}
      />
    </div>
  );
}
