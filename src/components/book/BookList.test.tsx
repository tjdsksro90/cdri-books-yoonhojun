import { act, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import BookList from '@/components/book/BookList';
import BookThumbnail from '@/components/book/BookThumbnail';
import { useWishlistStore } from '@/stores/wishlistStore';
import type { BookItemData } from '@/types/book';

vi.mock('@/components/book/BookThumbnail', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/components/book/BookThumbnail')>();
  return { default: vi.fn(original.default) };
});

const books: BookItemData[] = Array.from({ length: 20 }, (_, index) => ({
  id: String(index), title: `도서 ${index}`, author: '저자', price: 10000,
  salePrice: null, description: '', thumbnail: '', url: `https://example.com/${index}`,
}));

beforeEach(() => {
  vi.mocked(BookThumbnail).mockClear();
});

it('목록에 도서를 추가할 때 기존 항목은 다시 렌더링하지 않는다', () => {
  const { rerender } = render(<BookList books={books.slice(0, 10)} />);
  expect(BookThumbnail).toHaveBeenCalledTimes(10);
  vi.mocked(BookThumbnail).mockClear();

  rerender(<BookList books={books} />);
  expect(BookThumbnail).toHaveBeenCalledTimes(10);
  expect(screen.getAllByRole('listitem')).toHaveLength(20);

  vi.mocked(BookThumbnail).mockClear();
  rerender(<BookList books={[{ ...books[0], title: '변경된 제목' }, ...books.slice(1)]} />);
  expect(BookThumbnail).toHaveBeenCalledTimes(1);
  expect(screen.getByText('변경된 제목')).toBeInTheDocument();
});

it('찜 상태 변경은 해당 도서만 다시 렌더링한다', () => {
  render(<BookList books={books} />);
  vi.mocked(BookThumbnail).mockClear();
  act(() => useWishlistStore.getState().toggleWishlist(books[0]));
  expect(BookThumbnail).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button', { name: '도서 0 찜 해제' })).toHaveAttribute('aria-pressed', 'true');
});
