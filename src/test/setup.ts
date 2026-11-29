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
  // zustand store는 모듈에 하나만 있어서 테스트끼리 상태가 섞이지 않도록 초기화
  resetSearchStore();
  useSearchHistoryStore.setState({ history: [] });
  useWishlistStore.setState({ wishlist: [] });
  localStorage.clear();
});
