import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { resetSearchStore } from '@/stores/searchStore';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { MockIntersectionObserver } from '@/test/intersectionObserver';

globalThis.IntersectionObserver ??= MockIntersectionObserver as unknown as typeof IntersectionObserver;

afterEach(() => {
  cleanup();
  resetSearchStore();
  useSearchHistoryStore.setState({ history: [] });
  useWishlistStore.setState({ wishlist: [] });
  localStorage.clear();
});
