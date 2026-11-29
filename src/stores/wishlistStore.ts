import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BookItemData } from '@/types/book';

interface WishlistState {
  wishlist: BookItemData[];
  toggleWishlist: (book: BookItemData) => void;
  removeWishlist: (id: string) => void;
}

function isBookItem(value: unknown): value is BookItemData {
  if (typeof value !== 'object' || value === null) return false;
  const book = value as Partial<BookItemData>;
  return (
    typeof book.id === 'string' &&
    typeof book.title === 'string' &&
    typeof book.author === 'string' &&
    (book.price === null || (typeof book.price === 'number' && Number.isFinite(book.price))) &&
    (book.salePrice === null || (typeof book.salePrice === 'number' && Number.isFinite(book.salePrice))) &&
    typeof book.description === 'string' &&
    typeof book.thumbnail === 'string' &&
    typeof book.url === 'string'
  );
}

// 찜 목록 (localStorage에 저장해서 브라우저를 다시 켜도 유지)
// 찜한 시점의 책 데이터를 그대로 저장하므로 이후 API 결과(가격 등)와 다를 수 있음
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      wishlist: [],
      removeWishlist: (id) => set((state) => ({ wishlist: state.wishlist.filter((book) => book.id !== id) })),
      toggleWishlist: (book) =>
        set((state) => ({
          wishlist: state.wishlist.some((item) => item.id === book.id)
            ? state.wishlist.filter((item) => item.id !== book.id)
            : [book, ...state.wishlist],
        })),
    }),
    {
      name: 'book-wishlist',
      partialize: (state) => ({ wishlist: state.wishlist }),
      // 저장된 값이 깨져 있을 수 있어서 책 데이터 배열인지 확인 후 반영
      merge: (persisted, current) => {
        const wishlist = (persisted as Partial<WishlistState> | undefined)?.wishlist;
        return { ...current, wishlist: Array.isArray(wishlist) ? wishlist.filter(isBookItem) : [] };
      },
    },
  ),
);

// 찜 여부만 구독해서, 다른 책의 찜이 바뀔 때는 다시 렌더링되지 않도록 함
export const useIsWishlisted = (id: string) =>
  useWishlistStore((state) => state.wishlist.some((book) => book.id === id));
