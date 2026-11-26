import { useState } from 'react';
import type { EpisodeItem, SeasonItem } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';
import { VideoPlayerModal } from './VideoPlayerModal';

interface SeasonsAccordionProps {
  seasons: SeasonItem[];
  showTitle: string;
}

export function SeasonsAccordion({ seasons, showTitle }: SeasonsAccordionProps) {
  const { locale, t } = useI18n();
  const defaultSeason =
    seasons.find((s) => s.seasonNumber === '02')?.id ?? seasons[0]?.id ?? '';
  const [openSeasonId, setOpenSeasonId] = useState<string>(defaultSeason);
  const [activeEpisode, setActiveEpisode] = useState<EpisodeItem | null>(null);

  const toggleSeason = (id: string) => {
    setOpenSeasonId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      <div className="flex flex-col gap-[24px] xl:gap-[40px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[32px] xl:p-[40px]">
        <h2 className="text-[18px] md:text-[20px] xl:text-[24px] font-semibold leading-[1.5] text-white">
          {t.detail.seasonsAndEpisodes}
        </h2>

        <div className="flex flex-col gap-[16px] xl:gap-[20px]">
          {seasons.map((season) => {
            const isOpen = openSeasonId === season.id;
            const seasonTitle =
              locale === 'vi'
                ? `${t.detail.seasonPrefix} ${season.seasonNumber}`
                : season.title;
            const episodeCount =
              locale === 'vi'
                ? season.episodeCountLabel.replace(/Episodes/i, t.detail.episodesSuffix)
                : season.episodeCountLabel;

            return (
              <div
                key={season.id}
                className={`rounded-[12px] border border-[#262626] bg-[#0f0f0f] transition-all ${
                  isOpen
                    ? 'p-[20px] md:p-[32px] xl:p-[50px]'
                    : 'px-[20px] py-[16px] md:px-[32px] xl:px-[50px] xl:py-[24px]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleSeason(season.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-[10px]">
                    <span className="text-[16px] md:text-[20px] xl:text-[24px] font-semibold leading-[1.5] text-white">
                      {seasonTitle}
                    </span>
                    <span className="text-[14px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                      {episodeCount}
                    </span>
                  </div>

                  <span className="flex items-center justify-center rounded-full border border-[#262626] bg-[#141414] p-3 xl:p-[14px] shrink-0">
                    <img
                      src={
                        isOpen
                          ? '/assets/figma/icons/75d56.svg'
                          : '/assets/figma/icons/06ff0.svg'
                      }
                      alt={isOpen ? t.faq.collapse : t.faq.expand}
                      className="size-5 xl:size-[24px]"
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-[24px] xl:mt-[30px] flex flex-col">
                    {season.episodes.map((ep, idx) => {
                      const localizedEp = t.detail.defaultEpisodesById[ep.id];
                      const epTitle = localizedEp?.title ?? ep.title;
                      const epDescription = localizedEp?.description ?? ep.description;
                      const epDuration =
                        locale === 'vi'
                          ? ep.duration.replace(/min/i, t.detail.minuteUnit)
                          : ep.duration;

                      return (
                        <div
                          key={ep.id}
                          className={`flex flex-col gap-[16px] md:flex-row md:items-center md:gap-[20px] border-t border-[#262626] py-[24px] xl:py-[40px] ${
                            idx === season.episodes.length - 1 ? 'pb-0' : ''
                          }`}
                        >
                          <span className="hidden md:block w-[48px] xl:w-[60px] text-[24px] xl:text-[30px] font-semibold leading-[1.5] text-[#999999] shrink-0">
                            {ep.number}
                          </span>

                          <div className="flex items-center gap-4 md:contents">
                            <button
                              type="button"
                              onClick={() => setActiveEpisode(ep)}
                              aria-label={`${t.mediaHero.playNow} ${epTitle}`}
                              className="group relative h-[96px] w-[150px] xl:h-[118px] xl:w-[172px] shrink-0 overflow-hidden rounded-[12px] border border-[#262626]"
                            >
                              <img
                                src={ep.thumbnail}
                                alt={epTitle}
                                loading="lazy"
                                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/35" />
                              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-[67px] bg-black/60 p-[10px]">
                                <img
                                  src="/assets/figma/icons/cfb6a.svg"
                                  alt=""
                                  className="size-6 xl:size-[30px]"
                                />
                              </span>
                            </button>

                            <span className="md:hidden text-[24px] font-semibold text-[#999999]">
                              {ep.number}
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col gap-[10px] xl:gap-[14px] min-w-0">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <h3 className="text-[16px] md:text-[18px] xl:text-[20px] font-semibold leading-[1.5] text-white">
                                {epTitle}
                              </h3>
                              <span className="inline-flex items-center gap-[4px] self-start sm:self-auto rounded-[8px] border border-[#262626] bg-[#141414] px-[10px] py-[6px] xl:py-[8px] text-[12px] xl:text-[16px] font-medium text-[#999999] whitespace-nowrap shrink-0">
                                <img
                                  src="/assets/figma/icons/4f536.svg"
                                  alt=""
                                  className="size-4 xl:size-[24px]"
                                />
                                {epDuration}
                              </span>
                            </div>
                            <p className="text-[14px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                              {epDescription}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <VideoPlayerModal
        open={Boolean(activeEpisode)}
        title={
          activeEpisode
            ? `${showTitle} — ${
                t.detail.defaultEpisodesById[activeEpisode.id]?.title ??
                activeEpisode.title
              }`
            : showTitle
        }
        videoUrl={activeEpisode?.videoUrl}
        onClose={() => setActiveEpisode(null)}
      />
    </>
  );
}
