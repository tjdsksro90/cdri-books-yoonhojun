import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchBooks } from '@/api/book';
import SearchPage from '@/pages/SearchPage';
import { renderWithQueryClient } from '@/test/utils';
import type { BookSearchResponse } from '@/types/book';

vi.mock('@/api/book', () => ({
  searchBooks: vi.fn(),
}));

const searchBooksMock = vi.mocked(searchBooks);

const mockResponse: BookSearchResponse = {
  meta: { total_count: 21, pageable_count: 21, is_end: false },
  documents: [
    {
      title: '노르웨이의 숲',
      contents: '책 소개',
      url: 'https://search.daum.net/book1',
      isbn: '8937434482 9788937434488',
      datetime: '2017-05-10T00:00:00.000+09:00',
      authors: ['무라카미 하루키'],
      publisher: '민음사',
      translators: [],
      price: 16000,
      sale_price: 14400,
      thumbnail: '',
      status: '정상판매',
    },
  ],
};

afterEach(() => {
  searchBooksMock.mockReset();
});

describe('SearchPage', () => {
  it('처음에는 검색하지 않고 결과 없음 화면을 보여준다', () => {
    renderWithQueryClient(<SearchPage />);

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('검색된 결과가 없습니다.')).toBeInTheDocument();
    expect(searchBooksMock).not.toHaveBeenCalled();
  });

  it('검색어 입력 후 Enter를 누르면 검색 결과를 보여준다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockResolvedValue(mockResponse);
    renderWithQueryClient(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');

    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();
    expect(screen.getByText('21')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenCalledWith({ query: '하루키' });
  });

  it('공백만 입력하면 검색하지 않는다', async () => {
    const user = userEvent.setup();
    renderWithQueryClient(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '   {Enter}');

    expect(searchBooksMock).not.toHaveBeenCalled();
  });

  it('검색에 실패하면 에러 문구를 보여준다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockRejectedValue(new Error('도서 검색에 실패했습니다. (401)'));
    renderWithQueryClient(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');

    expect(await screen.findByText('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')).toBeInTheDocument();
  });
});
