import { Link } from 'react-router-dom';
import type { GenreCategory } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';

interface CategoryCardProps {
  category: GenreCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { t } = useI18n();
  const isTop10 = Boolean(category.badge);
  const localizedName =
    t.genres[category.slug] ?? t.genres[category.name] ?? category.name;

  return (
    <Link
      to={`/movies-and-shows?genre=${encodeURIComponent(category.slug)}`}
      className={`group flex flex-col justify-between rounded-[12px] border border-[#262626] bg-[#1a1a1a] transition-colors hover:border-[#404040] ${
        isTop10
          ? 'h-[310px] md:h-[340px] xl:h-[378px] p-5 xl:p-[30px]'
          : 'p-5 xl:p-[30px]'
      }`}
    >
      <div
        className={`relative flex flex-col overflow-hidden w-full ${
          isTop10
            ? 'flex-1 gap-[10px]'
            : 'h-[195px] md:h-[220px] xl:h-[252px] gap-[5px]'
        }`}
      >
        <div className={`flex flex-1 min-h-0 w-full ${isTop10 ? 'gap-[10px]' : 'gap-[5px]'}`}>
          <div className={`relative flex-1 h-full overflow-hidden ${isTop10 ? 'rounded-[4px]' : 'rounded-[10px]'}`}>
            <img
              src={category.posters[0]}
              alt={localizedName}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className={`relative flex-1 h-full overflow-hidden ${isTop10 ? 'rounded-[4px]' : 'rounded-[10px]'}`}>
            <img
              src={category.posters[1]}
              alt={localizedName}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        <div className={`flex flex-1 min-h-0 w-full ${isTop10 ? 'gap-[10px]' : 'gap-[5px]'}`}>
          <div className={`relative flex-1 h-full overflow-hidden ${isTop10 ? 'rounded-[4px]' : 'rounded-[10px]'}`}>
            <img
              src={category.posters[2]}
              alt={localizedName}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className={`relative flex-1 h-full overflow-hidden ${isTop10 ? 'rounded-[4px]' : 'rounded-[10px]'}`}>
            <img
              src={category.posters[3]}
              alt={localizedName}
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="category-fade pointer-events-none absolute inset-0" />
      </div>

      <div className="mt-2 flex items-center justify-between gap-4 w-full">
        <div className="flex flex-col items-start gap-1 min-w-0">
          {category.badge && (
            <span className="inline-flex items-center rounded-[5px] bg-[#e50000] px-[10px] py-[6px] text-[12px] xl:text-[16px] font-semibold leading-none text-white">
              {t.mediaCard.top10In}
            </span>
          )}
          <span
            className={`truncate font-semibold leading-[1.5] text-white ${
              isTop10 ? 'text-[16px] xl:text-[20px]' : 'text-[16px] xl:text-[18px]'
            }`}
          >
            {localizedName}
          </span>
        </div>

        <img
          src="/assets/figma/icons/8a795.svg"
          alt=""
          className="size-6 xl:size-[30px] shrink-0 transition-transform group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
