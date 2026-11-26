import { useState } from 'react';
import { CarouselHeader, MobileCarouselBar } from '@/components/CarouselHeader';
import { CategoryCard } from '@/components/CategoryCard';
import { MediaCard } from '@/components/MediaCard';
import { MediaHeroBanner } from '@/components/MediaHeroBanner';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useCarousel } from '@/hooks/useCarousel';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';

export function MoviesAndShowsPage() {
  const { t } = useI18n();
  const { data } = useAsyncData(() => catalogApi.getMoviesAndShows(), []);
  const [mobileTab, setMobileTab] = useState<'movies' | 'shows'>('movies');

  // Movies carousels
  const mGenres = useCarousel(data?.movies.genres ?? [], 5, 4);
  const mTop10 = useCarousel(data?.movies.top10Genres ?? [], 4, 4);
  const mTrending = useCarousel(data?.movies.trending ?? [], 5, 4);
  const mNewReleases = useCarousel(data?.movies.newReleases ?? [], 5, 4);
  const mMustWatch = useCarousel(data?.movies.mustWatch ?? [], 4, 4);

  // Shows carousels
  const sGenres = useCarousel(data?.shows.genres ?? [], 5, 4);
  const sTop10 = useCarousel(data?.shows.top10Genres ?? [], 4, 4);
  const sTrending = useCarousel(data?.shows.trending ?? [], 4, 4);
  const sNewReleases = useCarousel(data?.shows.newReleases ?? [], 4, 4);
  const sMustWatch = useCarousel(data?.shows.mustWatch ?? [], 4, 4);

  if (!data) {
    return (
      <div className="app-container py-24 text-center text-[#999999]">
        {t.moviesShowsPage.loading}
      </div>
    );
  }

  const renderMoviesSection = (isMobileVisible: boolean) => (
    <div
      className={`${
        isMobileVisible ? 'flex' : 'hidden md:flex'
      } flex-col items-start w-full`}
    >
      {/* Floating Red Badge */}
      <div className="relative z-10 -mb-[24px] hidden md:block px-[50px]">
        <span className="inline-flex items-center rounded-[8px] bg-[#e50000] px-[24px] py-[10px] text-[18px] xl:text-[20px] font-semibold leading-[1.5] text-white">
          {t.moviesShowsPage.moviesBadge}
        </span>
      </div>

      <div className="flex w-full flex-col gap-[50px] md:gap-[80px] xl:gap-[100px] md:rounded-[12px] md:border md:border-[#262626] md:p-[40px] xl:p-[50px]">
        {/* Our Genres */}
        <div id="movies-genres" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.ourGenres}
            activeIndicator={mGenres.activeIndicator}
            onPrev={mGenres.prev}
            onNext={mGenres.next}
            onSelectDot={(dot) => mGenres.goTo(dot % mGenres.totalPages)}
          />
          <div className="grid grid-cols-2 gap-[16px] md:grid-cols-3 lg:grid-cols-5 xl:gap-[30px]">
            {mGenres.visibleItems.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={mGenres.activeIndicator}
            onPrev={mGenres.prev}
            onNext={mGenres.next}
          />
        </div>

        {/* Popular Top 10 In Genres */}
        <div className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.top10Genres}
            activeIndicator={mTop10.activeIndicator}
            onPrev={mTop10.prev}
            onNext={mTop10.next}
            onSelectDot={(dot) => mTop10.goTo(dot % mTop10.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[30px]">
            {mTop10.visibleItems.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={mTop10.activeIndicator}
            onPrev={mTop10.prev}
            onNext={mTop10.next}
          />
        </div>

        {/* Trending Now */}
        <div id="movies-trending" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.trendingMovies}
            activeIndicator={mTrending.activeIndicator}
            onPrev={mTrending.prev}
            onNext={mTrending.next}
            onSelectDot={(dot) => mTrending.goTo(dot % mTrending.totalPages)}
          />
          <div className="grid grid-cols-2 gap-[16px] md:grid-cols-3 lg:grid-cols-5 xl:gap-[20px]">
            {mTrending.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={mTrending.activeIndicator}
            onPrev={mTrending.prev}
            onNext={mTrending.next}
          />
        </div>

        {/* New Releases */}
        <div id="movies-new-releases" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.newReleases}
            activeIndicator={mNewReleases.activeIndicator}
            onPrev={mNewReleases.prev}
            onNext={mNewReleases.next}
            onSelectDot={(dot) => mNewReleases.goTo(dot % mNewReleases.totalPages)}
          />
          <div className="grid grid-cols-2 gap-[16px] md:grid-cols-3 lg:grid-cols-5 xl:gap-[20px]">
            {mNewReleases.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={mNewReleases.activeIndicator}
            onPrev={mNewReleases.prev}
            onNext={mNewReleases.next}
          />
        </div>

        {/* Must - Watch Movies */}
        <div id="movies-must-watch" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.mustWatchMovies}
            activeIndicator={mMustWatch.activeIndicator}
            onPrev={mMustWatch.prev}
            onNext={mMustWatch.next}
            onSelectDot={(dot) => mMustWatch.goTo(dot % mMustWatch.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[20px]">
            {mMustWatch.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={mMustWatch.activeIndicator}
            onPrev={mMustWatch.prev}
            onNext={mMustWatch.next}
          />
        </div>
      </div>
    </div>
  );

  const renderShowsSection = (isMobileVisible: boolean) => (
    <div
      className={`${
        isMobileVisible ? 'flex' : 'hidden md:flex'
      } flex-col items-start w-full`}
    >
      {/* Floating Red Badge */}
      <div className="relative z-10 -mb-[24px] hidden md:block px-[50px]">
        <span className="inline-flex items-center rounded-[8px] bg-[#e50000] px-[24px] py-[10px] text-[18px] xl:text-[20px] font-semibold leading-[1.5] text-white">
          {t.moviesShowsPage.showsBadge}
        </span>
      </div>

      <div className="flex w-full flex-col gap-[50px] md:gap-[80px] xl:gap-[100px] md:rounded-[12px] md:border md:border-[#262626] md:p-[40px] xl:p-[50px]">
        {/* Our Genres */}
        <div id="shows-genres" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.ourGenres}
            activeIndicator={sGenres.activeIndicator}
            onPrev={sGenres.prev}
            onNext={sGenres.next}
            onSelectDot={(dot) => sGenres.goTo(dot % sGenres.totalPages)}
          />
          <div className="grid grid-cols-2 gap-[16px] md:grid-cols-3 lg:grid-cols-5 xl:gap-[30px]">
            {sGenres.visibleItems.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={sGenres.activeIndicator}
            onPrev={sGenres.prev}
            onNext={sGenres.next}
          />
        </div>

        {/* Popular Top 10 In Genres */}
        <div className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.top10Genres}
            activeIndicator={sTop10.activeIndicator}
            onPrev={sTop10.prev}
            onNext={sTop10.next}
            onSelectDot={(dot) => sTop10.goTo(dot % sTop10.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[30px]">
            {sTop10.visibleItems.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={sTop10.activeIndicator}
            onPrev={sTop10.prev}
            onNext={sTop10.next}
          />
        </div>

        {/* Trending Shows Now */}
        <div id="shows-trending" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.trendingShows}
            activeIndicator={sTrending.activeIndicator}
            onPrev={sTrending.prev}
            onNext={sTrending.next}
            onSelectDot={(dot) => sTrending.goTo(dot % sTrending.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[20px]">
            {sTrending.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={sTrending.activeIndicator}
            onPrev={sTrending.prev}
            onNext={sTrending.next}
          />
        </div>

        {/* New Released Shows */}
        <div id="shows-new-releases" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.newReleasedShows}
            activeIndicator={sNewReleases.activeIndicator}
            onPrev={sNewReleases.prev}
            onNext={sNewReleases.next}
            onSelectDot={(dot) => sNewReleases.goTo(dot % sNewReleases.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[20px]">
            {sNewReleases.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={sNewReleases.activeIndicator}
            onPrev={sNewReleases.prev}
            onNext={sNewReleases.next}
          />
        </div>

        {/* Must - Watch Shows */}
        <div id="shows-must-watch" className="flex flex-col gap-[24px] md:gap-[40px] xl:gap-[50px]">
          <CarouselHeader
            title={t.moviesShowsPage.mustWatchShows}
            activeIndicator={sMustWatch.activeIndicator}
            onPrev={sMustWatch.prev}
            onNext={sMustWatch.next}
            onSelectDot={(dot) => sMustWatch.goTo(dot % sMustWatch.totalPages)}
          />
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 xl:gap-[20px]">
            {sMustWatch.visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
          <MobileCarouselBar
            activeIndicator={sMustWatch.activeIndicator}
            onPrev={sMustWatch.prev}
            onNext={sMustWatch.next}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Featured Carousel Banner */}
      <MediaHeroBanner slides={data.heroSlides} />

      {/* Mobile Tab Switcher (Movies | Shows) */}
      <div className="app-container mt-12 md:hidden">
        <div className="grid grid-cols-2 rounded-[10px] border border-[#262626] bg-[#0f0f0f] p-[8px]">
          {(['movies', 'shows'] as const).map((tab) => {
            const active = mobileTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setMobileTab(tab)}
                className={`rounded-[8px] py-[12px] text-[14px] font-medium transition-colors ${
                  active ? 'bg-[#1f1f1f] text-white' : 'text-[#999999]'
                }`}
              >
                {tab === 'movies'
                  ? t.moviesShowsPage.moviesTab
                  : t.moviesShowsPage.showsTab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Movies & Shows Sections */}
      <section className="app-container mt-[50px] md:mt-[100px] xl:mt-[150px] flex flex-col gap-[100px] xl:gap-[150px]">
        {renderMoviesSection(mobileTab === 'movies')}
        {renderShowsSection(mobileTab === 'shows')}
      </section>
    </div>
  );
}
