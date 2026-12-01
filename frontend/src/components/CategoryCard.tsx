import { Link } from 'react-router-dom';
import type { GenreCategory } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';

interface CategoryCardProps {
  category: GenreCategory;
  fluid?: boolean;
}

/**
 * Compact Netflix-inspired genre showcase tile with 2x2 poster collage and golden hover highlight.
 */
export function CategoryCard({ category, fluid = false }: CategoryCardProps) {
  const { t } = useI18n();
  const localizedName =
    t.genres[category.slug] ?? t.genres[category.name] ?? category.name;

  return (
    <Link
      to={`/movies-and-shows?genre=${encodeURIComponent(category.slug)}`}
      className={`group relative flex flex-col justify-end aspect-[16/10] overflow-hidden rounded-[10px] border border-[#262626] bg-[#1a1a1a] transition-all duration-300 hover:scale-[1.03] hover:z-20 hover:border-[#ffc300]/60 hover:shadow-[0_14px_32px_rgba(0,0,0,0.75)] ${
        fluid
          ? 'w-full'
          : 'w-[220px] sm:w-[245px] md:w-[270px] xl:w-[295px] shrink-0 first:origin-left last:origin-right'
      }`}
    >
      {/* 2x2 Full-Bleed Backdrop Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[2px] transition-transform duration-500 group-hover:scale-105"
      >
        {category.posters.slice(0, 4).map((src, idx) => (
          <div key={idx} className="relative size-full overflow-hidden">
            <img
              src={src}
              alt=""
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Bottom Cinematic Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-black/15"
      />

      {/* Foreground Title & Arrow Pill */}
      <div className="relative z-10 mt-auto flex items-end justify-between gap-3 p-4">
        <div className="flex flex-col items-start min-w-0">
          {category.badge && (
            <span className="mb-1.5 inline-flex items-center rounded-[4px] bg-[#ffc300] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0f0f0f]">
              {t.mediaCard.top10In}
            </span>
          )}
          <span className="w-full truncate text-[16px] xl:text-[18px] font-bold leading-snug text-white">
            {localizedName}
          </span>
        </div>

        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#ffc300] group-hover:bg-[#ffc300] group-hover:text-[#0f0f0f]">
          <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M7.5 5L12.5 10L7.5 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
