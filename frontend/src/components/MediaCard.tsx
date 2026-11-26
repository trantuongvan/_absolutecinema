import { Link } from 'react-router-dom';
import type { MediaCardItem } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';

interface MediaCardProps {
  item: MediaCardItem;
}

function getStarBarIcon(rating = 4.5): string {
  if (rating >= 4.8) return '/assets/figma/icons/41c68.svg';
  if (rating >= 4.3) return '/assets/figma/icons/4fc70.svg';
  return '/assets/figma/icons/cd55d.svg';
}

export function MediaCard({ item }: MediaCardProps) {
  const { t } = useI18n();
  const targetRoute =
    item.mediaType === 'show' ? `/shows/${item.id}` : `/movies/${item.id}`;

  const cardHeight =
    item.variant === 'must-watch'
      ? 'h-[400px] md:h-[440px] xl:h-[500px]'
      : item.variant === 'show-series'
        ? 'h-[360px] md:h-[400px] xl:h-[444px]'
        : 'h-[320px] md:h-[348px] xl:h-[377px]';

  const localizedSeasonCount = item.seasonCount
    ? item.seasonCount.replace(/Season/i, t.mediaCard.seasonSuffix)
    : undefined;

  return (
    <Link
      to={targetRoute}
      className={`group flex flex-col gap-4 xl:gap-[20px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-3.5 md:p-4 xl:p-[20px] transition-colors hover:border-[#444444] ${cardHeight}`}
    >
      <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-[12px]">
        <img
          src={item.posterImage}
          alt={item.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {item.variant === 'trending-movie' && (
        <div className="flex items-center justify-between gap-2 w-full">
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] pl-[6px] pr-[10px] py-[6px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap">
            <img src="/assets/figma/icons/88637.svg" alt="" className="size-5 xl:size-[24px]" />
            {item.duration}
          </span>
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] pl-[6px] pr-[10px] py-[6px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap">
            <img src="/assets/figma/icons/cd18b.svg" alt="" className="size-5 xl:size-[24px]" />
            {item.views}
          </span>
        </div>
      )}

      {item.variant === 'new-release-movie' && (
        <div className="flex items-center justify-center rounded-[51px] border border-[#262626] bg-[#141414] px-[10px] py-[6px] w-full">
          <p className="truncate text-[12px] xl:text-[16px] font-medium leading-[1.5] text-center">
            <span className="text-[#999999]">{t.mediaCard.releasedAt} </span>
            <span className="text-[#bfbfbf]">{item.releasedAt}</span>
          </p>
        </div>
      )}

      {item.variant === 'show-series' && (
        <div className="flex items-center justify-between gap-2 w-full">
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] pl-[6px] pr-[10px] py-[6px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap">
            <img src="/assets/figma/icons/88637.svg" alt="" className="size-5 xl:size-[24px]" />
            {item.duration}
          </span>
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] pl-[6px] pr-[10px] py-[6px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap">
            <img src="/assets/figma/icons/63b2c.svg" alt="" className="size-5 xl:size-[24px]" />
            {localizedSeasonCount}
          </span>
        </div>
      )}

      {item.variant === 'must-watch' && (
        <div className="flex items-center justify-between gap-2 w-full">
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] pl-[6px] pr-[10px] py-[6px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap">
            <img src="/assets/figma/icons/88637.svg" alt="" className="size-5 xl:size-[24px]" />
            {item.duration}
          </span>
          <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] px-[10px] py-[6px] text-[12px] xl:text-[14px] font-medium text-[#999999] whitespace-nowrap">
            <img
              src={getStarBarIcon(item.rating)}
              alt={`${item.rating ?? 4.5} stars`}
              className="h-[14px] xl:h-[18px] w-auto"
            />
            {item.reviewCount}
          </span>
        </div>
      )}
    </Link>
  );
}
