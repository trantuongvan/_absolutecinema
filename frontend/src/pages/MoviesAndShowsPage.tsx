import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { GenreCategory, MediaCardItem } from '@shared/types';
import { CategoryCard } from '@/components/CategoryCard';
import { MediaCard } from '@/components/MediaCard';
import { MediaHeroBanner } from '@/components/MediaHeroBanner';
import { NetflixRow } from '@/components/NetflixRow';
import { VideoPlayerModal } from '@/components/VideoPlayerModal';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';

type CatalogTab = 'all' | 'movies' | 'shows';

function normalizeSlug(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, '-');
}

export function MoviesAndShowsPage() {
  const { t } = useI18n();
  const { data } = useAsyncData(() => catalogApi.getMoviesAndShows(), []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<CatalogTab>('all');
  const [playerTarget, setPlayerTarget] = useState<{
    title: string;
    videoUrl?: string;
  } | null>(null);

  const activeGenre = searchParams.get('genre') ?? '';

  const genreChips = useMemo(() => {
    if (!data) return [];
    const seen = new Set<string>();
    const combined: GenreCategory[] = [
      ...data.movies.genres,
      ...data.movies.top10Genres,
      ...data.shows.top10Genres,
    ];
    return combined.filter((cat) => {
      const slug = normalizeSlug(cat.slug);
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    });
  }, [data]);

  const filteredItems = useMemo(() => {
    if (!data || !activeGenre) return [];
    const targetSlug = normalizeSlug(activeGenre);

    const movieItems = [
      ...data.movies.mustWatch,
      ...data.movies.trending,
      ...data.movies.newReleases,
    ];
    const showItems = [
      ...data.shows.mustWatch,
      ...data.shows.trending,
      ...data.shows.newReleases,
    ];

    const pool =
      activeTab === 'movies'
        ? movieItems
        : activeTab === 'shows'
          ? showItems
          : [...movieItems, ...showItems];

    const seen = new Set<string>();
    return pool.filter((item) => {
      const key = `${item.mediaType}:${item.id}`;
      if (seen.has(key)) return false;
      const matches = item.genres?.some(
        (genre) => normalizeSlug(genre) === targetSlug,
      );
      if (!matches) return false;
      seen.add(key);
      return true;
    });
  }, [data, activeGenre, activeTab]);

  const handleSelectGenre = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (!slug || normalizeSlug(slug) === normalizeSlug(activeGenre)) {
      next.delete('genre');
    } else {
      next.set('genre', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const handlePlayCard = async (item: MediaCardItem) => {
    try {
      const detail = await catalogApi.getMediaDetail(item.mediaType, item.id);
      setPlayerTarget({ title: detail.title, videoUrl: detail.trailerUrl });
    } catch {
      setPlayerTarget({ title: item.title });
    }
  };

  if (!data) {
    return (
      <div className="app-container py-24 text-center text-[#999999]">
        {t.moviesShowsPage.loading}
      </div>
    );
  }

  const activeChip = genreChips.find(
    (c) => normalizeSlug(c.slug) === normalizeSlug(activeGenre),
  );
  const localizedActiveGenre = activeGenre
    ? (t.genres[activeGenre] ??
      t.genres[activeChip?.name ?? ''] ??
      activeChip?.name ??
      activeGenre)
    : '';

  const tabs: Array<{ key: CatalogTab; label: string }> = [
    { key: 'all', label: t.moviesShowsPage.allTab },
    { key: 'movies', label: t.moviesShowsPage.moviesTab },
    { key: 'shows', label: t.moviesShowsPage.showsTab },
  ];

  const showMovies = activeTab === 'all' || activeTab === 'movies';
  const showShows = activeTab === 'all' || activeTab === 'shows';

  return (
    <div>
      {/* Featured Carousel Billboard */}
      <MediaHeroBanner slides={data.heroSlides} />

      {/* Netflix Browse & Genre Filter Bar */}
      <section className="app-container mt-8 md:mt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Type Switcher */}
          <div
            role="tablist"
            aria-label="Media type filter"
            className="inline-flex items-center self-start rounded-[10px] border border-[#262626] bg-[#0f0f0f] p-1.5 shrink-0"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-[7px] px-4 py-2 text-[13px] md:text-[14px] transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#ffc300] text-[#0f0f0f] font-semibold'
                      : 'text-[#bfbfbf] font-medium hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Genre Quick-Filter Chip Rail */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              type="button"
              onClick={() => handleSelectGenre('')}
              aria-pressed={!activeGenre}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-[13px] transition-colors ${
                !activeGenre
                  ? 'border-[#ffc300] bg-[#ffc300] text-[#0f0f0f] font-semibold'
                  : 'border-[#262626] bg-[#1a1a1a] text-[#bfbfbf] font-medium hover:border-[#ffc300]/50 hover:text-white'
              }`}
            >
              {t.moviesShowsPage.allGenres}
            </button>

            {genreChips.map((chip) => {
              const isSelected =
                Boolean(activeGenre) &&
                normalizeSlug(chip.slug) === normalizeSlug(activeGenre);
              const label =
                t.genres[chip.slug] ?? t.genres[chip.name] ?? chip.name;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => handleSelectGenre(chip.slug)}
                  aria-pressed={isSelected}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-[13px] transition-colors ${
                    isSelected
                      ? 'border-[#ffc300] bg-[#ffc300] text-[#0f0f0f] font-semibold'
                      : 'border-[#262626] bg-[#1a1a1a] text-[#bfbfbf] font-medium hover:border-[#ffc300]/50 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Content: Filtered Grid OR Netflix Horizontal Rails */}
      <section className="app-container mt-8 md:mt-10 flex flex-col gap-10 md:gap-12 xl:gap-14">
        {activeGenre ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h2 className="text-[20px] md:text-[26px] font-bold text-white">
                  {t.moviesShowsPage.filteredResultsTitle}:{' '}
                  <span className="text-[#ffc300]">{localizedActiveGenre}</span>
                </h2>
                <span className="rounded-full border border-[#262626] bg-[#1a1a1a] px-2.5 py-0.5 text-[13px] font-semibold text-[#bfbfbf]">
                  {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleSelectGenre('')}
                className="rounded-[8px] border border-[#262626] bg-[#1a1a1a] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:border-[#ffc300]/60 hover:text-[#ffc300]"
              >
                {t.moviesShowsPage.clearFilter}
              </button>
            </div>

            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-[12px] border border-[#262626] bg-[#1a1a1a]/60 px-6 py-14 text-center">
                <p className="text-[15px] md:text-[16px] text-[#999999]">
                  {t.moviesShowsPage.noFilteredResults}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectGenre('')}
                  className="rounded-[8px] bg-[#ffc300] px-5 py-2.5 text-[14px] font-bold text-[#0f0f0f] transition-colors hover:bg-[#e6b000]"
                >
                  {t.moviesShowsPage.clearFilter}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
                {filteredItems.map((item) => (
                  <MediaCard
                    key={`${item.mediaType}-${item.id}`}
                    item={item}
                    fluid
                    onPlay={handlePlayCard}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {showMovies && (
              <div className="flex flex-col gap-10 md:gap-12 xl:gap-14">
                {activeTab === 'all' && (
                  <div className="flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#ffc300]" aria-hidden="true" />
                    <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#ffc300]">
                      {t.moviesShowsPage.moviesSectionTitle}
                    </span>
                  </div>
                )}

                <NetflixRow
                  id="movies-trending"
                  title={t.moviesShowsPage.top10Movies}
                  accentBadge={t.mediaCard.top10Badge}
                >
                  {data.movies.trending.map((item, idx) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      rank={idx + 1}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="movies-new-releases"
                  title={t.moviesShowsPage.newReleases}
                >
                  {data.movies.newReleases.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="movies-must-watch"
                  title={t.moviesShowsPage.mustWatchMovies}
                >
                  {data.movies.mustWatch.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="movies-genres"
                  title={t.moviesShowsPage.ourGenres}
                >
                  {data.movies.genres.map((cat) => (
                    <CategoryCard key={cat.id} category={cat} />
                  ))}
                </NetflixRow>

                <NetflixRow title={t.moviesShowsPage.top10Genres}>
                  {data.movies.top10Genres.map((cat) => (
                    <CategoryCard key={cat.id} category={cat} />
                  ))}
                </NetflixRow>
              </div>
            )}

            {showShows && (
              <div className="flex flex-col gap-10 md:gap-12 xl:gap-14">
                {activeTab === 'all' && (
                  <>
                    <div className="h-px w-full bg-[#262626]" />
                    <div className="flex items-center gap-2.5">
                      <span className="h-5 w-1 rounded-full bg-[#ffc300]" aria-hidden="true" />
                      <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#ffc300]">
                        {t.moviesShowsPage.showsSectionTitle}
                      </span>
                    </div>
                  </>
                )}

                <NetflixRow
                  id="shows-trending"
                  title={t.moviesShowsPage.top10Shows}
                  accentBadge={t.mediaCard.top10Badge}
                >
                  {data.shows.trending.map((item, idx) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      rank={idx + 1}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="shows-new-releases"
                  title={t.moviesShowsPage.newReleasedShows}
                >
                  {data.shows.newReleases.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="shows-must-watch"
                  title={t.moviesShowsPage.mustWatchShows}
                >
                  {data.shows.mustWatch.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      onPlay={handlePlayCard}
                    />
                  ))}
                </NetflixRow>

                <NetflixRow
                  id="shows-genres"
                  title={t.moviesShowsPage.top10Genres}
                >
                  {data.shows.top10Genres.map((cat) => (
                    <CategoryCard key={cat.id} category={cat} />
                  ))}
                </NetflixRow>
              </div>
            )}
          </>
        )}
      </section>

      <VideoPlayerModal
        open={Boolean(playerTarget)}
        title={playerTarget?.title ?? ''}
        videoUrl={playerTarget?.videoUrl}
        onClose={() => setPlayerTarget(null)}
      />
    </div>
  );
}
