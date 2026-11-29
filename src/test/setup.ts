import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { MockIntersectionObserver } from '@/test/intersectionObserver';

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver ??= ResizeObserverMock as unknown as typeof ResizeObserver;
globalThis.IntersectionObserver ??= MockIntersectionObserver as unknown as typeof IntersectionObserver;

afterEach(() => {
  cleanup();
  // 검색 기록이 다음 테스트에 남지 않도록 초기화
  localStorage.clear();
});
