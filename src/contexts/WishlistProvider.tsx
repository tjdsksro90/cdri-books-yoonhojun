import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { WishlistContext } from '@/contexts/wishlistContext';
import type { BookItemData } from '@/types/book';

const STORAGE_KEY = 'book-wishlist';

function isBookItem(value: unknown): value is BookItemData {
  return typeof value === 'object' && value !== null && typeof (value as BookItemData).id === 'string';
}

function readWishlist(): BookItemData[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed.filter(isBookItem) : [];
  } catch {
    return [];
  }
}

// 찜 목록은 검색 화면과 찜 화면에서 함께 쓰여서 Context로 공유
// 찜한 시점의 책 데이터를 그대로 저장하므로 이후 API 결과(가격 등)와 다를 수 있음
function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<BookItemData[]>(readWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // 시크릿 모드 등 저장이 막힌 환경에서는 저장만 생략
    }
  }, [wishlist]);

  const wishlistIds = useMemo(() => new Set(wishlist.map((book) => book.id)), [wishlist]);

  const isWishlisted = useCallback((id: string) => wishlistIds.has(id), [wishlistIds]);

  const toggleWishlist = useCallback((book: BookItemData) => {
    setWishlist((prev) =>
      prev.some((item) => item.id === book.id) ? prev.filter((item) => item.id !== book.id) : [book, ...prev],
    );
  }, []);

  const value = useMemo(() => ({ wishlist, isWishlisted, toggleWishlist }), [wishlist, isWishlisted, toggleWishlist]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export default WishlistProvider;
