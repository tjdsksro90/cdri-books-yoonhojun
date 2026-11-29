import { act, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import BookListSkeleton from '@/components/book/BookListSkeleton';

afterEach(() => { vi.useRealTimers(); });

it('로딩 안내는 즉시 제공하고 시각적 스켈레톤은 150ms 뒤 표시한다', () => {
  vi.useFakeTimers();
  const { container, unmount } = render(<BookListSkeleton />);
  expect(screen.getByRole('status', { name: '검색 중입니다...' })).toBeInTheDocument();
  const placeholders = container.querySelector('[aria-hidden="true"]');
  expect(placeholders).toHaveClass('invisible');
  act(() => { vi.advanceTimersByTime(150); });
  expect(placeholders).not.toHaveClass('invisible');
  unmount();
});

it('빠른 응답으로 사라질 때 표시 예약을 취소한다', () => {
  vi.useFakeTimers();
  const { unmount } = render(<BookListSkeleton />);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
