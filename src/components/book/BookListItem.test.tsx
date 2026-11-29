import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import BookListItem from '@/components/book/BookListItem';
import { renderWithProviders } from '@/test/utils';
import type { BookItemData } from '@/types/book';

const book: BookItemData = {
  id: '1',
  title: '테스트 도서',
  author: '테스트 저자',
  price: 16000,
  salePrice: 13500,
  description: '테스트 책 소개',
  thumbnail: '',
  url: 'https://example.com/book',
};

function renderItem(data: BookItemData = book) {
  return renderWithProviders(
    <ul>
      <BookListItem book={data} />
    </ul>,
  );
}

describe('BookListItem', () => {
  it('정보가 없는 도서는 접힌 화면과 상세 화면에 대체 문구를 표시한다', async () => {
    const user = userEvent.setup();
    renderItem({ ...book, title: ' ', author: '', description: '', price: null, salePrice: null });
    expect(screen.getByText('제목 정보 없음')).toBeInTheDocument();
    expect(screen.getByText('저자 정보 없음')).toBeInTheDocument();
    expect(screen.getByText('가격 정보 없음')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '상세보기' }));
    expect(screen.getByText('등록된 책 소개가 없습니다.')).toBeInTheDocument();
    expect(screen.getByText('가격 정보 없음')).toBeInTheDocument();
  });

  it('접힌 상태에서 제목, 저자, 할인가를 보여준다', () => {
    renderItem();

    expect(screen.getByText('테스트 도서')).toBeInTheDocument();
    expect(screen.getByText('테스트 저자')).toBeInTheDocument();
    expect(screen.getByText('13,500원')).toBeInTheDocument();
    expect(screen.queryByText('책 소개')).not.toBeInTheDocument();
  });

  it('구매하기는 새 탭으로 책 링크를 연다', () => {
    renderItem();

    const link = screen.getByRole('link', { name: '구매하기' });
    expect(link).toHaveAttribute('href', 'https://example.com/book');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('상세보기를 누르면 펼쳐지고, 다시 누르면 접힌다', async () => {
    const user = userEvent.setup();
    renderItem();

    await user.click(screen.getByRole('button', { name: '상세보기' }));

    expect(screen.getByText('책 소개')).toBeInTheDocument();
    expect(screen.getByText('테스트 책 소개')).toBeInTheDocument();
    expect(screen.getByText('16,000원')).toBeInTheDocument();
    expect(screen.getByText('할인가')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '상세보기' })).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('button', { name: '상세보기' }));

    expect(screen.queryByText('책 소개')).not.toBeInTheDocument();
  });

  it('할인가가 없으면 원가만 보여준다', async () => {
    const user = userEvent.setup();
    renderItem({ ...book, salePrice: null });

    expect(screen.getByText('16,000원')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '상세보기' }));

    expect(screen.queryByText('할인가')).not.toBeInTheDocument();
  });

  it('하트를 누르면 찜하고, 다시 누르면 찜을 해제한다', async () => {
    const user = userEvent.setup();
    renderItem();

    await user.click(screen.getByRole('button', { name: '테스트 도서 찜하기' }));

    expect(screen.getByRole('button', { name: '테스트 도서 찜 해제' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: '테스트 도서 찜 해제' }));

    expect(screen.getByRole('button', { name: '테스트 도서 찜하기' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('찜하면 찜한 시점의 책 데이터를 localStorage에 저장한다', async () => {
    const user = userEvent.setup();
    renderItem();

    await user.click(screen.getByRole('button', { name: '테스트 도서 찜하기' }));

    expect(JSON.parse(localStorage.getItem('book-wishlist')!).state.wishlist).toEqual([book]);
  });

  it('상세보기 전환 시 썸네일·제목은 깜빡이지 않고, 새로 나타나는 내용만 서서히 나타난다', async () => {
    const user = userEvent.setup();
    renderItem();

    // 처음 목록이 그려질 때는 페이드 효과가 없음
    expect(document.querySelector('.animate-fade-in')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '상세보기' }));

    const heart = screen.getByRole('button', { name: '테스트 도서 찜하기' });
    expect(heart.closest('.animate-fade-in')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '테스트 도서' }).closest('.animate-fade-in')).not.toBeInTheDocument();
    expect(screen.getByText('책 소개').closest('.animate-fade-in')).toBeInTheDocument();
  });
});
