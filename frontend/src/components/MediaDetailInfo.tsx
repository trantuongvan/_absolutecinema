import { useState, type ReactNode } from 'react';
import type { CreateReviewPayload, MediaDetail, ReviewItem } from '@shared/types';
import { useCarousel } from '@/hooks/useCarousel';
import { useI18n } from '@/i18n/LanguageContext';
import { reviewsApi } from '@/services/api/reviews.api';

interface MediaDetailInfoProps {
  detail: MediaDetail;
  topLeftSlot?: ReactNode;
}

function getRatingIcon(score: number): string {
  if (score >= 4.8) return '/assets/figma/icons/41c68.svg';
  if (score >= 4.3) return '/assets/figma/icons/4fc70.svg';
  return '/assets/figma/icons/cd55d.svg';
}

function getSidebarRatingIcon(score: number): string {
  return score >= 4.3
    ? '/assets/figma/icons/508fc.svg'
    : '/assets/figma/icons/fe113.svg';
}

export function MediaDetailInfo({ detail, topLeftSlot }: MediaDetailInfoProps) {
  const { locale, t } = useI18n();
  const [reviews, setReviews] = useState<ReviewItem[]>(detail.reviews);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const castCarousel = useCarousel(detail.cast, 8, 4);
  const reviewCarousel = useCarousel(reviews, 2, 4);

  const translateOrigin = (value: string) => {
    if (locale === 'en') return value;
    if (value === 'From India') return t.detail.originIndia;
    if (value === 'From USA') return t.detail.originUsa;
    if (value === 'From Vietnam') return t.detail.originVietnam;
    return value;
  };

  const localizedDescription =
    t.detail.descriptionsById[detail.id] ??
    (locale === 'vi'
      ? `${detail.title} ${t.detail.defaultDescSuffix}`
      : detail.description);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    setSubmitting(true);
    try {
      const payload: CreateReviewPayload = {
        author: author.trim(),
        origin: origin.trim() || t.detail.originVietnam,
        rating,
        comment: comment.trim(),
      };
      const created = await reviewsApi.addReview(detail.id, payload);
      setReviews((prev) => [created, ...prev]);
      reviewCarousel.goTo(0);
      setAuthor('');
      setOrigin('');
      setComment('');
      setRating(5);
      setReviewModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="app-container mt-[50px] md:mt-[80px] xl:mt-[100px]">
        <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_519px] items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-[20px] xl:gap-[30px] min-w-0">
            {topLeftSlot}

            {/* Description Card */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[40px] xl:p-[50px]">
              <h2 className="text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                {t.detail.description}
              </h2>
              <p className="text-[14px] md:text-[16px] xl:text-[18px] font-medium leading-[1.5] text-white">
                {localizedDescription}
              </p>
            </div>

            {/* Cast Card */}
            <div className="flex flex-col gap-[20px] xl:gap-[30px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[40px] xl:p-[50px]">
              <div className="flex items-center justify-between gap-4">
                <h2
                  className="text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]"
                  style={{ fontFamily: 'var(--font-archivo)' }}
                >
                  {t.detail.cast}
                </h2>
                <div className="flex items-center gap-[10px]">
                  <button
                    type="button"
                    onClick={castCarousel.prev}
                    aria-label={t.detail.prevCast}
                    className="flex items-center justify-center rounded-full border border-[#262626] bg-[#141414] p-3 xl:p-[14px] transition-colors hover:bg-[#262626]"
                  >
                    <img src="/assets/figma/icons/923f9.svg" alt="" className="size-5 xl:size-[24px]" />
                  </button>
                  <button
                    type="button"
                    onClick={castCarousel.next}
                    aria-label={t.detail.nextCast}
                    className="flex items-center justify-center rounded-full border border-[#262626] bg-[#141414] p-3 xl:p-[14px] transition-colors hover:bg-[#262626]"
                  >
                    <img src="/assets/figma/icons/b970f.svg" alt="" className="size-5 xl:size-[24px]" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-[12px] xl:gap-[20px]">
                {castCarousel.visibleItems.map((person) => (
                  <div
                    key={person.id}
                    title={person.name}
                    className="h-[75px] md:h-[89px] xl:h-[109px] overflow-hidden rounded-[10px] xl:rounded-[12px] border border-[#262626]"
                  >
                    <img
                      src={person.avatarImage}
                      alt={person.name}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Card */}
            <div className="flex flex-col items-center gap-[24px] xl:gap-[40px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[40px] xl:p-[50px]">
              <div className="flex items-center justify-between gap-4 w-full">
                <h2 className="text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                  {t.detail.reviews}
                </h2>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(true)}
                  className="inline-flex items-center gap-[4px] rounded-[8px] border border-[#262626] bg-[#141414] px-3.5 py-2.5 xl:px-[16px] xl:py-[14px] text-[14px] xl:text-[18px] font-medium leading-[1.53] text-white transition-colors hover:bg-[#262626]"
                >
                  <img src="/assets/figma/icons/25c64.svg" alt="" className="size-5 xl:size-[30px]" />
                  {t.detail.addYourReview}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 xl:gap-[20px] w-full">
                {reviewCarousel.visibleItems.map((rev) => {
                  const localizedRev = t.detail.defaultReviewsById[rev.id];
                  const revOrigin = localizedRev?.origin ?? translateOrigin(rev.origin);
                  const revComment = localizedRev?.comment ?? rev.comment;

                  return (
                    <article
                      key={rev.id}
                      className="flex flex-col gap-[16px] xl:gap-[20px] rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-[24px] xl:p-[40px]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="truncate text-[16px] xl:text-[20px] font-medium leading-[1.5] text-white">
                            {rev.author}
                          </p>
                          <p className="truncate text-[14px] xl:text-[18px] font-medium leading-[1.5] text-[#999999]">
                            {revOrigin}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-[4px] rounded-[51px] border border-[#262626] bg-[#141414] px-[10px] py-[6px] text-[14px] xl:text-[18px] font-medium text-[#999999] shrink-0">
                          <img
                            src={getRatingIcon(rev.rating)}
                            alt={`${rev.rating} stars`}
                            className="h-[14px] xl:h-[18px] w-auto"
                          />
                          {rev.rating}
                        </span>
                      </div>

                      <p className="text-[14px] xl:text-[18px] font-normal leading-[1.5] text-[#999999]">
                        {revComment}
                      </p>
                    </article>
                  );
                })}
              </div>

              <div className="flex items-center gap-[10px]">
                <button
                  type="button"
                  onClick={reviewCarousel.prev}
                  aria-label={t.detail.prevReviews}
                  className="flex items-center justify-center rounded-full border border-[#262626] bg-[#141414] p-3 xl:p-[14px] transition-colors hover:bg-[#262626]"
                >
                  <img src="/assets/figma/icons/923f9.svg" alt="" className="size-5 xl:size-[24px]" />
                </button>
                <div className="flex items-center gap-[3px] w-[81px]">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-[4px] rounded-[100px] transition-all ${
                        idx === reviewCarousel.activeIndicator
                          ? 'w-[23px] bg-[#ffc300]'
                          : 'flex-1 bg-[#333333]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={reviewCarousel.next}
                  aria-label={t.detail.nextReviews}
                  className="flex items-center justify-center rounded-full border border-[#262626] bg-[#141414] p-3 xl:p-[14px] transition-colors hover:bg-[#262626]"
                >
                  <img src="/assets/figma/icons/b970f.svg" alt="" className="size-5 xl:size-[24px]" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Metadata Sidebar */}
          <aside className="flex flex-col gap-[24px] xl:gap-[30px] rounded-[12px] border border-[#262626] bg-[#1a1a1a] p-[24px] md:p-[40px] xl:p-[50px]">
            {/* Released Year */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <div className="flex items-center gap-[4px]">
                <img src="/assets/figma/icons/e1b0d.svg" alt="" className="size-5 xl:size-[24px]" />
                <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                  {t.detail.releasedYear}
                </span>
              </div>
              <p className="text-[16px] xl:text-[20px] font-semibold text-white">
                {detail.releasedYear}
              </p>
            </div>

            {/* Available Languages */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <div className="flex items-center gap-[4px]">
                <img src="/assets/figma/icons/efaf3.svg" alt="" className="size-5 xl:size-[24px]" />
                <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                  {t.detail.availableLanguages}
                </span>
              </div>
              <div className="flex flex-wrap gap-[10px]">
                {detail.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-[6px] xl:rounded-[8px] border border-[#262626] bg-[#141414] px-[12px] py-[6px] xl:px-[14px] xl:py-[8px] text-[14px] xl:text-[18px] font-medium text-white"
                  >
                    {t.languages[lang] ?? lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Ratings */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <div className="flex items-center gap-[4px]">
                <img src="/assets/figma/icons/f6f14.svg" alt="" className="size-5 xl:size-[24px]" />
                <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                  {t.detail.ratings}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-[16px] xl:gap-[20px]">
                {detail.ratings.map((item) => (
                  <div
                    key={item.source}
                    className="flex flex-col gap-[4px] rounded-[8px] border border-[#262626] bg-[#141414] p-[14px] xl:p-[16px]"
                  >
                    <span className="text-[14px] xl:text-[20px] font-semibold text-white">
                      {item.source}
                    </span>
                    <div className="flex items-center gap-[4px]">
                      <img
                        src={getSidebarRatingIcon(item.score)}
                        alt={`${item.score} stars`}
                        className="h-[18px] xl:h-[24px] w-auto"
                      />
                      <span className="text-[14px] xl:text-[20px] font-medium text-white">
                        {item.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <div className="flex items-center gap-[4px]">
                <img src="/assets/figma/icons/af322.svg" alt="" className="size-5 xl:size-[24px]" />
                <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                  {t.detail.genres}
                </span>
              </div>
              <div className="flex flex-wrap gap-[10px]">
                {detail.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-[6px] xl:rounded-[8px] border border-[#262626] bg-[#141414] px-[12px] py-[6px] xl:px-[14px] xl:py-[8px] text-[14px] xl:text-[18px] font-medium text-white"
                  >
                    {t.genres[genre] ?? genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Director */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                {t.detail.director}
              </span>
              <div className="flex items-center gap-[10px] rounded-[8px] border border-[#262626] bg-[#141414] p-[12px] xl:p-[14px]">
                <img
                  src={detail.director.avatarImage}
                  alt={detail.director.name}
                  className="h-[50px] w-[47px] xl:h-[60px] xl:w-[56.56px] rounded-[8px] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-[16px] xl:text-[18px] font-medium text-white">
                    {detail.director.name}
                  </p>
                  <p className="truncate text-[14px] xl:text-[16px] font-medium text-[#999999]">
                    {translateOrigin(detail.director.origin)}
                  </p>
                </div>
              </div>
            </div>

            {/* Music */}
            <div className="flex flex-col gap-[10px] xl:gap-[14px]">
              <span className="text-[14px] xl:text-[18px] font-medium text-[#999999]">
                {t.detail.music}
              </span>
              <div className="flex items-center gap-[10px] rounded-[8px] border border-[#262626] bg-[#141414] p-[12px] xl:p-[14px]">
                <img
                  src={detail.music.avatarImage}
                  alt={detail.music.name}
                  className="h-[50px] w-[47px] xl:h-[60px] xl:w-[56.56px] rounded-[8px] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-[16px] xl:text-[18px] font-medium text-white">
                    {detail.music.name}
                  </p>
                  <p className="truncate text-[14px] xl:text-[16px] font-medium text-[#999999]">
                    {translateOrigin(detail.music.origin)}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Add Review Modal */}
      {reviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setReviewModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t.detail.addYourReview}
        >
          <form
            onSubmit={handleSubmitReview}
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[520px] flex-col gap-5 rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-6 md:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-white">
                {t.detail.modalTitlePrefix} {detail.title}
              </h3>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="text-[14px] text-[#999999] hover:text-white"
              >
                {t.detail.close}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-[14px] font-medium text-white">
                {t.detail.yourName}
                <input
                  required
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={t.detail.yourNamePlaceholder}
                  className="rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#999999] focus:border-[#ffc300] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 text-[14px] font-medium text-white">
                {t.detail.location}
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={t.detail.locationPlaceholder}
                  className="rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#999999] focus:border-[#ffc300] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-[14px] font-medium text-white">
              {t.detail.ratingLabel}
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3 text-[15px] text-white focus:border-[#ffc300] focus:outline-none"
              >
                <option value={5}>5.0 {t.detail.starsSuffix}</option>
                <option value={4.5}>4.5 {t.detail.starsSuffix}</option>
                <option value={4}>4.0 {t.detail.starsSuffix}</option>
                <option value={3.5}>3.5 {t.detail.starsSuffix}</option>
                <option value={3}>3.0 {t.detail.starsSuffix}</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-[14px] font-medium text-white">
              {t.detail.reviewLabel}
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.detail.reviewPlaceholder}
                className="rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3 text-[15px] text-white placeholder:text-[#999999] focus:border-[#ffc300] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-[8px] bg-[#ffc300] px-6 py-3.5 text-[16px] font-bold text-[#0f0f0f] transition-colors hover:bg-[#e6b000]"
            >
              {submitting ? t.detail.submitting : t.detail.submitReview}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
