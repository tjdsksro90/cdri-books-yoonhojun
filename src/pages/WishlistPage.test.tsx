import { act, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import WishlistPage from '@/pages/WishlistPage';
import { useWishlistStore } from '@/stores/wishlistStore';
import { triggerIntersection } from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/utils';
import type { BookItemData } from '@/types/book';

// jsdom에는 네이티브 dialog의 열기/닫기가 없어 DOM 상태만 모의한다.
const showModalDescriptor = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal');
const closeDescriptor = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close');
beforeAll(() => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true, value(this: HTMLDialogElement) { this.setAttribute('open', ''); },
  });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true, value(this: HTMLDialogElement) { this.removeAttribute('open'); },
  });
});
afterAll(() => {
  if (showModalDescriptor) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', showModalDescriptor);
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  if (closeDescriptor) Object.defineProperty(HTMLDialogElement.prototype, 'close', closeDescriptor);
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
});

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

  it('확인창에서 찜 해제를 승인하면 해당 도서만 제거한다', async () => {
    const user = userEvent.setup();
    renderWithWishlist([createBook(1), createBook(2)]);

    await user.click(screen.getByRole('button', { name: '찜한 도서 1 찜 해제' }));

    const dialog = screen.getByRole('dialog', { name: '이 책을 찜 목록에서 삭제할까요?' });
    expect(useWishlistStore.getState().wishlist).toHaveLength(2);
    expect(within(dialog).getByRole('button', { name: '취소' })).toHaveFocus();
    await user.click(within(dialog).getByRole('button', { name: '찜 해제' }));

    expect(screen.queryByText('찜한 도서 1')).not.toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('book-wishlist')!).state.wishlist).toHaveLength(1);
    expect(screen.getByText('찜한 도서 2')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  });

  it('취소하거나 Escape로 닫으면 찜한 책을 유지한다', async () => {
    const user = userEvent.setup();
    renderWithWishlist([createBook(1)]);
    const trigger = screen.getByRole('button', { name: '찜한 도서 1 찜 해제' });
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: '취소' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(useWishlistStore.getState().wishlist).toHaveLength(1);
    await user.click(trigger);
    // Escape가 발생시키는 네이티브 dialog cancel 이벤트
    fireEvent(screen.getByRole('dialog'), new Event('cancel', { bubbles: false, cancelable: true }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(useWishlistStore.getState().wishlist).toHaveLength(1);
  });

  it('확인창 바깥 배경을 누르면 닫히고, 확인창 안쪽을 누르면 닫히지 않는다', async () => {
    const user = userEvent.setup();
    renderWithWishlist([createBook(1)]);

    await user.click(screen.getByRole('button', { name: '찜한 도서 1 찜 해제' }));
    const dialog = screen.getByRole('dialog');

    // 확인창 안쪽(제목) 클릭은 닫지 않음
    await user.click(within(dialog).getByRole('heading', { name: '이 책을 찜 목록에서 삭제할까요?' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // 브라우저에서 ::backdrop을 누르면 이벤트 대상이 dialog 자신이 됨
    await user.click(dialog);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(useWishlistStore.getState().wishlist).toHaveLength(1);
  });

  it('상세보기에서도 확인 후 마지막 책을 해제하면 빈 목록을 표시한다', async () => {
    const user = userEvent.setup();
    renderWithWishlist([createBook(1)]);
    await user.click(screen.getByRole('button', { name: '상세보기' }));
    await user.click(screen.getByRole('button', { name: '찜한 도서 1 찜 해제' }));
    await user.click(screen.getByRole('button', { name: '찜 해제' }));
    expect(screen.getByText('찜한 책이 없습니다.')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('10개씩 보여주고, 목록 끝이 보이면 다음 10개를 보여준다', () => {
    renderWithWishlist(Array.from({ length: 15 }, (_, index) => createBook(index + 1)));

    expect(screen.getAllByRole('listitem')).toHaveLength(10);

    act(() => triggerIntersection());

    expect(screen.getAllByRole('listitem')).toHaveLength(15);
  });
});
