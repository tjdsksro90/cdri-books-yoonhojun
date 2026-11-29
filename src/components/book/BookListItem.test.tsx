import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import BookListItem from '@/components/book/BookListItem';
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
  isLiked: false,
};

function renderItem(data: BookItemData = book) {
  return render(
    <ul>
      <BookListItem book={data} />
    </ul>,
  );
}

describe('BookListItem', () => {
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

  it('찜 여부에 따라 찜 버튼 상태가 바뀐다', () => {
    renderItem({ ...book, isLiked: true });

    expect(screen.getByRole('button', { name: '찜 해제' })).toHaveAttribute('aria-pressed', 'true');
  });
});
