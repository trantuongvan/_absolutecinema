import { useParams } from 'react-router-dom';
import { MediaDetailInfo } from '@/components/MediaDetailInfo';
import { MediaHeroBanner } from '@/components/MediaHeroBanner';
import { SeasonsAccordion } from '@/components/SeasonsAccordion';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';

export function ShowDetailPage() {
  const { id = 'stranger-things' } = useParams();
  const { locale, t } = useI18n();
  const { data: detail } = useAsyncData(
    () => catalogApi.getMediaDetail('show', id),
    [id],
  );

  if (!detail) {
    return (
      <div className="app-container py-24 text-center text-[#999999]">
        {t.detail.loadingShow}
      </div>
    );
  }

  const localizedHeroDesc =
    t.detail.heroDescriptionsById[detail.id] ??
    (locale === 'vi'
      ? `${detail.title} ${t.detail.defaultHeroSuffix}`
      : detail.heroDescription);

  return (
    <div>
      <MediaHeroBanner
        slides={[
          {
            id: detail.id,
            mediaType: 'show',
            title: detail.title,
            description: localizedHeroDesc,
            backdropImage: detail.backdropImage,
            trailerUrl: detail.trailerUrl,
          },
        ]}
      />
      <MediaDetailInfo
        key={detail.id}
        detail={detail}
        topLeftSlot={
          detail.seasons?.length ? (
            <SeasonsAccordion seasons={detail.seasons} showTitle={detail.title} />
          ) : undefined
        }
      />
    </div>
  );
}
