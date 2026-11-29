import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import WishlistPage from '@/pages/WishlistPage';
import { useWishlistStore } from '@/stores/wishlistStore';
import { triggerIntersection } from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/utils';
import type { BookItemData } from '@/types/book';

const createBook = (index: number): BookItemData => ({
  id: `book-${index}`,
  title: `찜한 도서 ${index}`,
  author: '테스트 저자',
  price: 15000,
  salePrice: null,
  description: '책 소개',
  thumbnail: '',
  url: `https://example.com/book-${index}`,
});

function renderWithWishlist(books: BookItemData[]) {
  useWishlistStore.setState({ wishlist: books });
  return renderWithProviders(<WishlistPage />);
}

describe('WishlistPage', () => {
  it('찜한 책이 없으면 빈 화면을 보여준다', () => {
    renderWithWishlist([]);

    expect(screen.getByText('찜한 책이 없습니다.')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('저장된 찜 목록을 보여준다', () => {
    renderWithWishlist([createBook(1), createBook(2)]);

    expect(screen.getByText('찜한 도서 1')).toBeInTheDocument();
    expect(screen.getByText('찜한 도서 2')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('찜을 해제하면 목록에서 바로 사라진다', async () => {
    const user = userEvent.setup();
    renderWithWishlist([createBook(1), createBook(2)]);

    await user.click(screen.getByRole('button', { name: '찜한 도서 1 찜 해제' }));

    expect(screen.queryByText('찜한 도서 1')).not.toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('book-wishlist')!).state.wishlist).toHaveLength(1);
  });

  it('10개씩 보여주고, 목록 끝이 보이면 다음 10개를 보여준다', () => {
    renderWithWishlist(Array.from({ length: 15 }, (_, index) => createBook(index + 1)));

    expect(screen.getAllByRole('listitem')).toHaveLength(10);

    act(() => triggerIntersection());

    expect(screen.getAllByRole('listitem')).toHaveLength(15);
  });
});
