import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/LanguageContext';
import { HERO_POSTER_ROWS } from '@/services/mock/home.mock';

export function CtaBanner() {
  const { t } = useI18n();

  return (
    <section className="app-container mt-[80px] md:mt-[110px] xl:mt-[150px]">
      <div className="relative flex flex-col items-center justify-between gap-10 overflow-hidden rounded-[12px] border border-[#262626] bg-[#0f0f0f] px-6 py-12 text-center md:flex-row md:px-14 md:py-20 md:text-left xl:gap-[100px] xl:px-[80px] xl:py-[100px]">
        {/* Background Poster Grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-10 flex flex-col gap-[20px] opacity-90"
        >
          {HERO_POSTER_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex flex-1 gap-[20px] min-h-0 w-full">
              {row.map((src, cIdx) => (
                <div key={cIdx} className="relative flex-1 min-w-[110px] h-full overflow-hidden">
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
          <div className="cta-banner-gradient absolute inset-0" />
        </div>

        {/* Left Copy */}
        <div className="relative z-10 flex flex-1 flex-col gap-[10px] xl:gap-[14px]">
          <h2 className="text-[24px] md:text-[32px] xl:text-[48px] font-bold leading-[1.5] text-white">
            {t.ctaBanner.title}
          </h2>
          <p className="text-[14px] md:text-[16px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
            {t.ctaBanner.subtitle}
          </p>
        </div>

        {/* Right CTA Button */}
        <Link
          to="/subscriptions"
          className="relative z-10 inline-flex items-center justify-center rounded-[8px] bg-[#e50000] px-[20px] py-[14px] xl:px-[24px] xl:py-[18px] text-[14px] xl:text-[18px] font-semibold leading-[1.5] text-white whitespace-nowrap transition-colors hover:bg-[#cc0000] shrink-0"
        >
          {t.ctaBanner.button}
        </Link>
      </div>
    </section>
  );
}
