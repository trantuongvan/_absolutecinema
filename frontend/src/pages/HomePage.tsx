import { Link } from 'react-router-dom';
import { CarouselHeader, MobileCarouselBar } from '@/components/CarouselHeader';
import { CategoryCard } from '@/components/CategoryCard';
import { DevicesSection } from '@/components/DevicesSection';
import { FaqSection } from '@/components/FaqSection';
import { PricingSection } from '@/components/PricingSection';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useCarousel } from '@/hooks/useCarousel';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';
import { subscriptionApi } from '@/services/api/subscription.api';
import { supportApi } from '@/services/api/support.api';
import { HOME_OVERLAY_TEXTURE } from '@/services/mock/home.mock';

export function HomePage() {
  const { t } = useI18n();
  const homeData = useAsyncData(() => catalogApi.getHome(), []);
  const devicesData = useAsyncData(() => supportApi.getDevices(), []);
  const faqData = useAsyncData(() => supportApi.getFaqs(), []);
  const plansData = useAsyncData(() => subscriptionApi.getPlans(), []);

  const categoriesCarousel = useCarousel(homeData.data?.categories ?? [], 5, 4);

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
            className="inline-flex items-center gap-[4px] rounded-[8px] bg-[#e50000] px-[24px] py-[14px] xl:py-[18px] text-[14px] xl:text-[18px] font-semibold leading-[1.5] text-white whitespace-nowrap transition-colors hover:bg-[#cc0000]"
          >
            <img
              src="/assets/figma/icons/a7f72.svg"
              alt=""
              className="size-6 xl:size-[28px]"
            />
            {t.hero.cta}
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section
        id="categories"
        className="app-container mt-[80px] md:mt-[140px] xl:mt-[200px]"
      >
        <div className="flex flex-col gap-[40px] md:gap-[60px] xl:gap-[80px]">
          <CarouselHeader
            title={t.home.categoriesTitle}
            subtitle={t.home.categoriesSubtitle}
            activeIndicator={categoriesCarousel.activeIndicator}
            totalDots={4}
            onPrev={categoriesCarousel.prev}
            onNext={categoriesCarousel.next}
            onSelectDot={(dot) =>
              categoriesCarousel.goTo(dot % categoriesCarousel.totalPages)
            }
          />

          <div className="grid grid-cols-2 gap-[16px] md:grid-cols-3 lg:grid-cols-5 xl:gap-[30px]">
            {categoriesCarousel.visibleItems.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <MobileCarouselBar
            activeIndicator={categoriesCarousel.activeIndicator}
            onPrev={categoriesCarousel.prev}
            onNext={categoriesCarousel.next}
          />
        </div>
      </section>

      {/* Devices Section */}
      <DevicesSection devices={devicesData.data ?? []} />

      {/* FAQ Section */}
      {faqData.data && <FaqSection items={faqData.data} />}

      {/* Pricing Section */}
      <div className="mt-[80px] md:mt-[120px] xl:mt-[150px]">
        <PricingSection plans={plansData.data ?? []} headingSize="home" />
      </div>
    </div>
  );
}
