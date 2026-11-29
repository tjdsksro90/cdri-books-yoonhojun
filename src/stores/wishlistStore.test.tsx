import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import WishlistPage from '@/pages/WishlistPage';
import { useWishlistStore } from '@/stores/wishlistStore';
import { renderWithProviders } from '@/test/utils';
import type { BookItemData } from '@/types/book';

const book: BookItemData = {
  id: 'valid', title: '정상 도서', author: '저자', price: 15000,
  salePrice: null, description: '', thumbnail: '', url: 'https://example.com/book',
};

it('가격이 없는 정상 도서도 저장 후 복원한다', async () => {
  const unpriced = { ...book, price: null };
  useWishlistStore.getState().toggleWishlist(unpriced);
  await useWishlistStore.persist.rehydrate();
  expect(useWishlistStore.getState().wishlist).toEqual([unpriced]);
});

it('불완전한 저장 항목은 제외하고 정상 찜 도서는 화면에 표시한다', async () => {
  localStorage.setItem('book-wishlist', JSON.stringify({
    state: { wishlist: [book, { id: 'broken' }, { ...book, id: 'bad-price', price: '15000' },
      { ...book, id: 'bad-sale', salePrice: '10000' }, { ...book, id: 'bad-title', title: {} }, null] },
    version: 0,
  }));
  await useWishlistStore.persist.rehydrate();
  expect(useWishlistStore.getState().wishlist).toEqual([book]);
  renderWithProviders(<WishlistPage />);
  expect(screen.getByText('정상 도서')).toBeInTheDocument();
  expect(screen.getByText('15,000원')).toBeInTheDocument();
});

it('할인가가 있는 정상 저장 항목도 유지한다', async () => {
  const discounted = { ...book, salePrice: 12000 };
  localStorage.setItem('book-wishlist', JSON.stringify({ state: { wishlist: [discounted] }, version: 0 }));
  await useWishlistStore.persist.rehydrate();
  expect(useWishlistStore.getState().wishlist).toEqual([discounted]);
});
