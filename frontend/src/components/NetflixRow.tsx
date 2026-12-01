import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/LanguageContext';

interface NetflixRowProps {
  id?: string;
  title: string;
  subtitle?: string;
  accentBadge?: string;
  exploreTo?: string;
  exploreLabel?: string;
  children: ReactNode;
}

/**
 * Horizontal Netflix-style content rail with hover edge chevrons and top-right progress segments.
 */
export function NetflixRow({
  id,
  title,
  subtitle,
  accentBadge,
  exploreTo,
  exploreLabel,
  children,
}: NetflixRowProps) {
  const { t } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activeSegment, setActiveSegment] = useState(0);
  const [totalSegments, setTotalSegments] = useState(0);

  const updateMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);

    if (maxScroll <= 4) {
      setTotalSegments(0);
      setActiveSegment(0);
      return;
    }

    const ratio = el.scrollWidth / Math.max(1, el.clientWidth);
    const segs = Math.min(6, Math.max(2, Math.ceil(ratio)));
    setTotalSegments(segs);

    const progress = maxScroll > 0 ? el.scrollLeft / maxScroll : 0;
    const nextActive = Math.min(segs - 1, Math.max(0, Math.round(progress * (segs - 1))));
    setActiveSegment(nextActive);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const frameId = window.requestAnimationFrame(updateMetrics);
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateMetrics())
        : null;

    observer?.observe(el);
    window.addEventListener('resize', updateMetrics);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [children, updateMetrics]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.floor(el.clientWidth * 0.82));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToSegment = (idx: number) => {
    const el = scrollRef.current;
    if (!el || totalSegments <= 1) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = (idx / (totalSegments - 1)) * maxScroll;
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  return (
    <section id={id} className="group/row relative w-full">
      {/* Row Header */}
      <div className="mb-3 md:mb-4 flex items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {accentBadge && (
              <span className="rounded-[4px] bg-[#ffc300] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0f0f0f]">
                {accentBadge}
              </span>
            )}
            <h2 className="text-[18px] md:text-[22px] xl:text-[24px] font-bold tracking-tight text-white">
              {title}
            </h2>
            {exploreTo && exploreLabel && (
              <Link
                to={exploreTo}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#ffc300] transition-all duration-200 md:opacity-0 md:-translate-x-1 md:group-hover/row:opacity-100 md:group-hover/row:translate-x-0 hover:underline"
              >
                <span>{exploreLabel}</span>
                <svg
                  className="size-3.5 shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            )}
          </div>
          {subtitle && (
            <p className="mt-1 text-[13px] md:text-[15px] text-[#999999] max-w-[820px]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Netflix-style Progress Segments */}
        {totalSegments > 1 && (
          <div className="hidden sm:flex items-center gap-[3px] pb-1.5 shrink-0">
            {Array.from({ length: totalSegments }).map((_, idx) => {
              const isActive = idx === activeSegment;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToSegment(idx)}
                  aria-label={`${t.carousel.slide} ${idx + 1}`}
                  className={`h-[3px] rounded-full transition-all ${
                    isActive
                      ? 'w-[18px] bg-[#ffc300]'
                      : 'w-[10px] bg-white/25 hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Horizontal Scroll Rail */}
      <div className="relative group/rail">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label={`${t.carousel.previous} ${title}`}
            className="hidden md:flex absolute left-0 inset-y-0 z-30 w-12 xl:w-14 items-center justify-center bg-gradient-to-r from-[#141414]/95 via-[#141414]/75 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/rail:opacity-100 hover:text-[#ffc300]"
          >
            <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 6L9 12L15 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={updateMetrics}
          className="flex items-stretch gap-3 md:gap-4 overflow-x-auto scroll-smooth no-scrollbar py-5 -my-5 px-1"
        >
          {children}
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label={`${t.carousel.next} ${title}`}
            className="hidden md:flex absolute right-0 inset-y-0 z-30 w-12 xl:w-14 items-center justify-center bg-gradient-to-l from-[#141414]/95 via-[#141414]/75 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/rail:opacity-100 hover:text-[#ffc300]"
          >
            <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 6L15 12L9 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
