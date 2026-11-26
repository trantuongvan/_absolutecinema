import { useCallback, useEffect, useMemo, useState } from 'react';

export function useCarousel<T>(items: T[], itemsPerPage: number, totalDots = 4) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(items.length / Math.max(1, itemsPerPage)));

  useEffect(() => {
    if (page >= totalPages) {
      setPage(0);
    }
  }, [page, totalPages]);

  const visibleItems = useMemo(() => {
    const start = page * itemsPerPage;
    return items.slice(start, start + itemsPerPage);
  }, [items, page, itemsPerPage]);

  const prev = useCallback(() => {
    setPage((current) => (current <= 0 ? totalPages - 1 : current - 1));
  }, [totalPages]);

  const next = useCallback(() => {
    setPage((current) => (current >= totalPages - 1 ? 0 : current + 1));
  }, [totalPages]);

  const goTo = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, targetPage));
      setPage(clamped);
    },
    [totalPages],
  );

  const activeIndicator = page % totalDots;

  return {
    page,
    totalPages,
    visibleItems,
    prev,
    next,
    goTo,
    activeIndicator,
    totalDots,
  };
}
