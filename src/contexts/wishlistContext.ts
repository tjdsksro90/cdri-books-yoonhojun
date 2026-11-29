import { createContext } from 'react';
import type { BookItemData } from '@/types/book';

export interface WishlistContextValue {
  wishlist: BookItemData[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (book: BookItemData) => void;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);
