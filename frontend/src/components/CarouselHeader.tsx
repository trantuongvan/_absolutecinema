import { useI18n } from '@/i18n/LanguageContext';

interface CarouselHeaderProps {
  title: string;
  subtitle?: string;
  activeIndicator: number;
  totalDots?: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectDot?: (index: number) => void;
}

export function CarouselHeader({
  title,
  subtitle,
  activeIndicator,
  totalDots = 4,
  onPrev,
  onNext,
  onSelectDot,
}: CarouselHeaderProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12 xl:gap-[100px] w-full">
      <div className="flex flex-1 flex-col gap-[10px] xl:gap-[14px]">
        <h2 className="text-[24px] md:text-[30px] xl:text-[38px] font-bold leading-[1.5] text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
            {subtitle}
          </p>
        )}
      </div>

      <div className="hidden md:flex items-center gap-3 xl:gap-4 rounded-[12px] border border-[#1f1f1f] bg-[#0f0f0f] p-3 xl:p-4 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label={`${t.carousel.previous} ${title}`}
          className="flex items-center justify-center rounded-[8px] border border-[#1f1f1f] bg-[#1a1a1a] p-2.5 xl:p-[14px] transition-colors hover:bg-[#262626]"
        >
          <img
            src="/assets/figma/icons/c5dc7.svg"
            alt=""
            className="size-6 xl:size-[28px]"
          />
        </button>

        <div className="flex items-center gap-[3px] w-[81px]">
          {Array.from({ length: totalDots }).map((_, idx) => {
            const isActive = idx === activeIndicator;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`${t.carousel.slide} ${idx + 1}`}
                onClick={() => onSelectDot?.(idx)}
                className={`h-[4px] rounded-[100px] transition-all ${
                  isActive
                    ? 'w-[23px] bg-[#ffc300]'
                    : 'flex-1 bg-[#333333] hover:bg-[#555555]'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label={`${t.carousel.next} ${title}`}
          className="flex items-center justify-center rounded-[8px] border border-[#1f1f1f] bg-[#1a1a1a] p-2.5 xl:p-[14px] transition-colors hover:bg-[#262626]"
        >
          <img
            src="/assets/figma/icons/3205d.svg"
            alt=""
            className="size-6 xl:size-[28px]"
          />
        </button>
      </div>
    </div>
  );
}

interface MobileProgressBarProps {
  activeIndicator: number;
  totalDots?: number;
  onPrev: () => void;
  onNext: () => void;
}

export function MobileCarouselBar({
  activeIndicator,
  totalDots = 4,
  onPrev,
  onNext,
}: MobileProgressBarProps) {
  const { t } = useI18n();

  return (
    <div className="mt-5 flex md:hidden items-center justify-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        aria-label={t.carousel.previous}
        className="rounded-[8px] border border-[#1f1f1f] bg-[#1a1a1a] p-2"
      >
        <img src="/assets/figma/icons/c5dc7.svg" alt="" className="size-5" />
      </button>
      <div className="flex items-center gap-[3px] w-[84px]">
        {Array.from({ length: totalDots }).map((_, idx) => (
          <span
            key={idx}
            className={`h-[5px] rounded-[100px] transition-all ${
              idx === activeIndicator ? 'w-[24px] bg-[#ffc300]' : 'flex-1 bg-[#333333]'
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onNext}
        aria-label={t.carousel.next}
        className="rounded-[8px] border border-[#1f1f1f] bg-[#1a1a1a] p-2"
      >
        <img src="/assets/figma/icons/3205d.svg" alt="" className="size-5" />
      </button>
    </div>
  );
}
