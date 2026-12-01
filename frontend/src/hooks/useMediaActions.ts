import { useCallback, useEffect, useState } from 'react';

const WATCHLIST_STORAGE_KEY = 'ac_watchlist';
const LIKED_STORAGE_KEY = 'ac_liked';
const MEDIA_ACTIONS_EVENT = 'ac:media-actions';

function readStoredMap(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // Ignore storage parse/access errors
  }
  return {};
}

function writeStoredMap(key: string, map: Record<string, boolean>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
    window.dispatchEvent(new Event(MEDIA_ACTIONS_EVENT));
  } catch {
    // Ignore storage quota/access errors
  }
}

/**
 * Synchronizes user watchlist and liked media actions across cards and hero banners.
 */
export function useMediaActions() {
  const [watchlistIds, setWatchlistIds] = useState<Record<string, boolean>>(() =>
    readStoredMap(WATCHLIST_STORAGE_KEY),
  );
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() =>
    readStoredMap(LIKED_STORAGE_KEY),
  );

  useEffect(() => {
    const sync = () => {
      setWatchlistIds(readStoredMap(WATCHLIST_STORAGE_KEY));
      setLikedIds(readStoredMap(LIKED_STORAGE_KEY));
    };

    window.addEventListener(MEDIA_ACTIONS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(MEDIA_ACTIONS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const isSaved = useCallback(
    (id: string) => Boolean(watchlistIds[id]),
    [watchlistIds],
  );

  const isLiked = useCallback(
    (id: string) => Boolean(likedIds[id]),
    [likedIds],
  );

  const toggleWatchlist = useCallback((id: string) => {
    const current = readStoredMap(WATCHLIST_STORAGE_KEY);
    const next = { ...current, [id]: !current[id] };
    if (!next[id]) delete next[id];
    setWatchlistIds(next);
    writeStoredMap(WATCHLIST_STORAGE_KEY, next);
  }, []);

  const toggleLiked = useCallback((id: string) => {
    const current = readStoredMap(LIKED_STORAGE_KEY);
    const next = { ...current, [id]: !current[id] };
    if (!next[id]) delete next[id];
    setLikedIds(next);
    writeStoredMap(LIKED_STORAGE_KEY, next);
  }, []);

  return {
    watchlistIds,
    likedIds,
    isSaved,
    isLiked,
    toggleWatchlist,
    toggleLiked,
  };
}
