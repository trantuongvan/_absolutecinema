import { useEffect } from 'react';
import { useI18n } from '@/i18n/LanguageContext';

interface VideoPlayerModalProps {
  open: boolean;
  title: string;
  videoUrl?: string;
  onClose: () => void;
}

export function VideoPlayerModal({
  open,
  title,
  videoUrl,
  onClose,
}: VideoPlayerModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const embedSrc = videoUrl
    ? `${videoUrl}${videoUrl.includes('?') ? '&' : '?'}autoplay=1&rel=0`
    : 'https://www.youtube.com/embed/TcMBFSGVi1c?autoplay=1&rel=0';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="w-full max-w-[960px] overflow-hidden rounded-[12px] border border-[#262626] bg-[#0f0f0f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#262626] px-5 py-3.5">
          <p className="truncate text-[18px] font-semibold text-white">
            {title} — {t.videoModal.playerSuffix}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[8px] border border-[#262626] bg-[#1a1a1a] px-3 py-1.5 text-[14px] font-medium text-white hover:bg-[#262626]"
          >
            {t.videoModal.close}
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={embedSrc}
            title={title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            className="size-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
