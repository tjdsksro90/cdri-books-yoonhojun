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
      merge: (persisted, current) => {
        const wishlist = (persisted as Partial<WishlistState> | undefined)?.wishlist;
        return { ...current, wishlist: Array.isArray(wishlist) ? wishlist.filter(isBookItem) : [] };
      },
    },
  ),
);

export const useIsWishlisted = (id: string) =>
  useWishlistStore((state) => state.wishlist.some((book) => book.id === id));
