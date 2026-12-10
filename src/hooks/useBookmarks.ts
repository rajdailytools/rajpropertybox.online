import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'rpb-bookmarked-tools';

function readBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(readBookmarks);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setBookmarks(readBookmarks());
      }
    };
    const onCustom = () => setBookmarks(readBookmarks());
    window.addEventListener('storage', onStorage);
    window.addEventListener('rpb-bookmarks-updated', onCustom);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('rpb-bookmarks-updated', onCustom);
    };
  }, []);

  const toggleBookmark = useCallback((slug: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event('rpb-bookmarks-updated'));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const isBookmarked = useCallback((slug: string) => bookmarks.includes(slug), [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
}
