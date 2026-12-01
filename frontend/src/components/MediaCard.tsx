import { Link, useNavigate } from 'react-router-dom';
import type { MediaCardItem } from '@shared/types';
import { useMediaActions } from '@/hooks/useMediaActions';
import { useI18n } from '@/i18n/LanguageContext';

interface MediaCardProps {
  item: MediaCardItem;
  rank?: number;
  onPlay?: (item: MediaCardItem) => void;
  fluid?: boolean;
}

/**
 * Netflix-inspired full-bleed poster card with optional Top 10 outlined ranking numeral and hover quick-actions.
 */
export function MediaCard({ item, rank, onPlay, fluid = false }: MediaCardProps) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { isSaved, isLiked, toggleWatchlist, toggleLiked } = useMediaActions();

  const targetRoute =
    item.mediaType === 'show' ? `/shows/${item.id}` : `/movies/${item.id}`;
  const isRankMode = rank !== undefined;
  const saved = isSaved(item.id);
  const liked = isLiked(item.id);

  const localizedSeasonCount = item.seasonCount
    ? item.seasonCount.replace(/Season/i, t.mediaCard.seasonSuffix)
    : undefined;

  const primaryStat =
    localizedSeasonCount ?? item.duration ?? item.releasedAt ?? undefined;
  const secondaryStat = item.views ?? item.reviewCount ?? undefined;
  const localizedGenres = item.genres
    ?.slice(0, 2)
    .map((g) => t.genres[g] ?? g)
    .join(' • ');

  const widthClass = fluid
    ? 'w-full'
    : isRankMode
      ? rank === 10
        ? 'w-[235px] sm:w-[257px] md:w-[282px] xl:w-[304px] shrink-0 first:origin-left last:origin-right'
        : 'w-[215px] sm:w-[235px] md:w-[258px] xl:w-[280px] shrink-0 first:origin-left last:origin-right'
      : 'w-[155px] sm:w-[175px] md:w-[195px] lg:w-[208px] xl:w-[222px] shrink-0 first:origin-left last:origin-right';

  const handlePlayClick = () => {
    if (onPlay) {
      onPlay(item);
      return;
    }
    navigate(targetRoute);
  };

  return (
    <article
      className={`group relative transition-transform duration-300 ease-out hover:scale-[1.06] hover:z-20 ${
        isRankMode ? 'flex items-end' : ''
      } ${widthClass}`}
    >
      {isRankMode && (
        <div
          aria-hidden="true"
          className={`relative z-0 shrink-0 select-none pointer-events-none leading-none ${
            rank === 10
              ? '-mr-4 md:-mr-5 w-[76px] sm:w-[84px] md:w-[92px] xl:w-[96px]'
              : '-mr-3.5 md:-mr-4 w-[56px] sm:w-[62px] md:w-[68px] xl:w-[72px]'
          }`}
        >
          <svg
            viewBox={rank === 10 ? '0 0 140 150' : '0 0 96 150'}
            className="h-[118px] sm:h-[130px] md:h-[146px] w-full overflow-visible"
          >
            <text
              x={rank === 10 ? '132' : '90'}
              y="134"
              textAnchor="end"
              fontFamily="var(--font-archivo), system-ui, sans-serif"
              fontWeight="900"
              fontSize={rank === 10 ? '122' : '142'}
              letterSpacing={rank === 10 ? '-10' : '0'}
              fill="#141414"
              strokeWidth="4.5"
              paintOrder="stroke fill"
              className="stroke-[#5a5a5a] transition-colors duration-300 group-hover:stroke-[#ffc300]"
            >
              {rank}
            </text>
          </svg>
        </div>
      )}

      {/* Full-Bleed 2:3 Poster Frame */}
      <div
        className={`relative flex flex-col justify-between aspect-[2/3] overflow-hidden rounded-[8px] bg-[#1a1a1a] transition-shadow duration-300 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.85)] group-hover:ring-1 group-hover:ring-[#ffc300]/60 ${
          isRankMode ? 'flex-1 min-w-0 z-10' : 'w-full'
        }`}
      >
        <img
          src={item.posterImage}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Full-Card Navigation Overlay (kept separate from foreground action buttons) */}
        <Link
          to={targetRoute}
          aria-label={item.title}
          className="absolute inset-0 z-10"
        />

        {/* Top Micro-Badges */}
        <div className="relative z-20 flex items-start justify-between gap-2 p-2.5 pointer-events-none">
          {isRankMode ? (
            <span className="rounded-[4px] bg-[#ffc300] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0f0f0f]">
              {t.mediaCard.top10Badge}
            </span>
          ) : item.variant === 'new-release-movie' ? (
            <span className="rounded-[4px] bg-[#ffc300] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0f0f0f]">
              {t.mediaCard.newBadge}
            </span>
          ) : (
            <span />
          )}

          {item.rating !== undefined && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-[#ffc300] backdrop-blur-md">
              <svg className="size-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 1.3l2.06 4.18 4.61.67-3.33 3.25.79 4.6L8 11.82 3.87 14l.79-4.6L1.33 6.15l4.61-.67L8 1.3z" />
              </svg>
              {item.rating.toFixed(1)}
            </span>
          )}
        </div>

        {/* Bottom Gradient Vignette + Hover Quick-Action Bar + Title */}
        <div className="relative z-20 mt-auto flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-12 pb-3 px-3 pointer-events-none">
          {/* Desktop Hover Quick-Action Controls */}
          <div className="pointer-events-auto mb-2 hidden md:flex items-center gap-1.5 opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label={`${t.mediaCard.play} ${item.title}`}
              title={t.mediaCard.play}
              className="flex size-8 items-center justify-center rounded-full bg-[#ffc300] text-[#0f0f0f] transition-transform hover:scale-105 hover:bg-[#ffd026]"
            >
              <svg className="size-4 translate-x-[1px]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M6 4.5a.75.75 0 0 1 1.13-.65l9 5.5a.75.75 0 0 1 0 1.3l-9 5.5A.75.75 0 0 1 6 15.5v-11z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => toggleWatchlist(item.id)}
              aria-label={saved ? t.mediaCard.inMyList : t.mediaCard.addToList}
              aria-pressed={saved}
              title={saved ? t.mediaCard.inMyList : t.mediaCard.addToList}
              className={`flex size-8 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                saved
                  ? 'border-[#ffc300] bg-[#ffc300]/20 text-[#ffc300]'
                  : 'border-white/30 bg-black/65 text-white hover:border-[#ffc300] hover:text-[#ffc300]'
              }`}
            >
              {saved ? (
                <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M5 10.5l3.5 3.5L15 7"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M10 4.5v11M4.5 10h11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleLiked(item.id)}
              aria-label={t.mediaCard.like}
              aria-pressed={liked}
              title={t.mediaCard.like}
              className={`flex size-8 items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                liked
                  ? 'border-[#ffc300] bg-[#ffc300]/20 text-[#ffc300]'
                  : 'border-white/30 bg-black/65 text-white hover:border-[#ffc300] hover:text-[#ffc300]'
              }`}
            >
              <svg
                className="size-4"
                viewBox="0 0 20 20"
                fill={liked ? 'currentColor' : 'none'}
                aria-hidden="true"
              >
                <path
                  d="M6.2 9.2v7.3H3.8a.8.8 0 0 1-.8-.8V10a.8.8 0 0 1 .8-.8h2.4zm2.2 7.3h5.4a1.6 1.6 0 0 0 1.56-1.26l1.02-4.6A1.5 1.5 0 0 0 14.92 9H11.6l.56-3.1a1.15 1.15 0 0 0-2.17-.71L8.4 8.7v7.8z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <Link
              to={targetRoute}
              aria-label={`${t.mediaCard.moreInfo} ${item.title}`}
              title={t.mediaCard.moreInfo}
              className="ml-auto flex size-8 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white transition-colors hover:border-[#ffc300] hover:text-[#ffc300]"
            >
              <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5.5 8l4.5 4.5L14.5 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <h3 className="text-[13px] md:text-[14px] xl:text-[15px] font-bold leading-snug text-white line-clamp-1">
            {item.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#cccccc]">
            <span className="rounded-[3px] border border-white/25 px-1 py-[1px] text-[9px] font-semibold text-white/90">
              {t.mediaCard.hdBadge}
            </span>
            {primaryStat && <span className="truncate">{primaryStat}</span>}
            {secondaryStat && (
              <span className="text-[#999999]">• {secondaryStat}</span>
            )}
          </div>

          {localizedGenres && (
            <p className="mt-1 hidden sm:block truncate text-[11px] text-[#999999]">
              {localizedGenres}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
