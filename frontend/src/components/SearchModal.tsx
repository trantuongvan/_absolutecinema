import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { MediaCardItem } from '@shared/types';
import { useI18n } from '@/i18n/LanguageContext';
import { catalogApi } from '@/services/api/catalog.api';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MediaCardItem[]>([]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const timer = window.setTimeout(() => {
      catalogApi.searchMedia(query).then((items) => {
        if (active) setResults(items);
      });
    }, 150);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [open, query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.searchModal.dialogLabel}
    >
      <div
        className="w-full max-w-[680px] rounded-[12px] border border-[#262626] bg-[#0f0f0f] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 rounded-[8px] border border-[#262626] bg-[#141414] px-4 py-3">
          <img src="/assets/figma/icons/e37ea.svg" alt="" className="size-6 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchModal.placeholder}
            className="w-full bg-transparent text-[16px] text-white placeholder:text-[#999999] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] border border-[#262626] bg-[#1a1a1a] px-3 py-1 text-[13px] font-medium text-[#bfbfbf] hover:text-white"
          >
            {t.searchModal.esc}
          </button>
        </div>

        <div className="mt-5 max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <p className="py-8 text-center text-[15px] text-[#999999]">
              {t.searchModal.emptyPrefix} &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((item) => {
              const typeLabel =
                item.mediaType === 'show' ? t.searchModal.show : t.searchModal.movie;
              const genreText = item.genres?.length
                ? ` • ${item.genres.map((g) => t.genres[g] ?? g).join(', ')}`
                : '';

              return (
                <Link
                  key={`${item.mediaType}-${item.id}`}
                  to={item.mediaType === 'show' ? `/shows/${item.id}` : `/movies/${item.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 rounded-[8px] border border-transparent bg-[#141414] p-3 transition-colors hover:border-[#262626] hover:bg-[#1a1a1a]"
                >
                  <img
                    src={item.posterImage}
                    alt={item.title}
                    className="h-14 w-11 rounded-[6px] object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[16px] font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="text-[13px] text-[#999999]">
                      {typeLabel}
                      {genreText}
                    </p>
                  </div>
                  <img src="/assets/figma/icons/8a795.svg" alt="" className="size-5 shrink-0" />
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
