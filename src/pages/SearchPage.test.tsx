import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchBooks } from '@/api/book';
import SearchPage from '@/pages/SearchPage';
import { triggerIntersection } from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/utils';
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
  it('첫 검색과 추가 로딩에 스켈레톤을 표시하고 기존 결과는 유지한다', async () => {
    const user = userEvent.setup();
    let resolveFirst!: (value: BookSearchResponse) => void;
    let resolveNext!: (value: BookSearchResponse) => void;
    searchBooksMock
      .mockImplementationOnce(() => new Promise((resolve) => { resolveFirst = resolve; }))
      .mockImplementationOnce(() => new Promise((resolve) => { resolveNext = resolve; }));
    renderWithProviders(<SearchPage />);
    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    expect(screen.getByRole('status', { name: '검색 중입니다...' })).toBeInTheDocument();
    await act(async () => { resolveFirst(mockResponse); });
    await screen.findByText('노르웨이의 숲');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    act(() => triggerIntersection());
    expect(await screen.findByRole('status', { name: '다음 도서를 불러오는 중입니다...' })).toBeInTheDocument();
    expect(screen.getByText('노르웨이의 숲')).toBeInTheDocument();
    await act(async () => {
      resolveNext({ ...mockResponse, meta: { ...mockResponse.meta, is_end: true },
        documents: [{ ...mockResponse.documents[0], title: '추가 도서', url: 'https://example.com/next' }] });
    });
    await screen.findByText('추가 도서');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('검색 실패 후 같은 검색어를 제출하면 다시 요청한다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockRejectedValueOnce(new Error('temporary failure')).mockResolvedValue(mockResponse);
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    await screen.findByText('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    await user.keyboard('{Enter}');

    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenCalledTimes(2);
    expect(searchBooksMock).toHaveBeenLastCalledWith({ query: '하루키', page: 1 }, expect.any(AbortSignal));
  });

  it('검색 실패 화면에서 다시 시도 버튼으로 재요청한다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockRejectedValueOnce(new Error('temporary failure')).mockResolvedValue(mockResponse);
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    await screen.findByText('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    await user.click(screen.getByRole('button', { name: '다시 시도' }));

    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenCalledTimes(2);
  });

  it('실패 후 검색어를 바꾸면 새 검색어로 요청한다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockRejectedValueOnce(new Error('temporary failure')).mockResolvedValue(mockResponse);
    renderWithProviders(<SearchPage />);
    const input = screen.getByRole('combobox', { name: '검색어' });
    await user.type(input, '이전 검색어{Enter}');
    await screen.findByText('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    await user.clear(input);
    await user.type(input, '하루키{Enter}');

    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenLastCalledWith({ query: '하루키', page: 1 }, expect.any(AbortSignal));
  });

  it('처음에는 검색하지 않고 결과 없음 화면을 보여준다', () => {
    renderWithProviders(<SearchPage />);

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('검색된 결과가 없습니다.')).toBeInTheDocument();
    expect(searchBooksMock).not.toHaveBeenCalled();
  });

  it('검색어 입력 후 Enter를 누르면 검색 결과를 보여준다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockResolvedValue(mockResponse);
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');

    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();
    expect(screen.getByText('21')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenCalledWith({ query: '하루키', page: 1 }, expect.any(AbortSignal));
  });

  it('공백만 입력하면 검색하지 않는다', async () => {
    const user = userEvent.setup();
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '   {Enter}');

    expect(searchBooksMock).not.toHaveBeenCalled();
  });

  it('검색에 실패하면 에러 문구를 보여준다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockRejectedValue(new Error('도서 검색에 실패했습니다. (401)'));
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');

    expect(await screen.findByText('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')).toBeInTheDocument();
  });
});

describe('SearchPage 무한 스크롤', () => {
  const createPage = (page: number, isEnd: boolean): BookSearchResponse => ({
    meta: { total_count: 2, pageable_count: 2, is_end: isEnd },
    documents: [{ ...mockResponse.documents[0], title: `${page}페이지 도서`, url: `https://search.daum.net/book${page}` }],
  });

  it('목록 끝이 화면에 보이면 다음 페이지를 불러와 이어 붙인다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockImplementation(async ({ page = 1 }) => createPage(page, page === 2));
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    expect(await screen.findByText('1페이지 도서')).toBeInTheDocument();

    act(() => triggerIntersection());

    expect(await screen.findByText('2페이지 도서')).toBeInTheDocument();
    expect(screen.getByText('1페이지 도서')).toBeInTheDocument();
    expect(searchBooksMock).toHaveBeenLastCalledWith({ query: '하루키', page: 2 }, expect.any(AbortSignal));
  });

  it('마지막 페이지(is_end)면 더 이상 불러오지 않는다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockResolvedValue(createPage(1, true));
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    expect(await screen.findByText('1페이지 도서')).toBeInTheDocument();

    act(() => triggerIntersection());

    expect(searchBooksMock).toHaveBeenCalledTimes(1);
  });

  it('다음 페이지만 실패하면 기존 목록은 유지하고 다시 시도할 수 있다', async () => {
    const user = userEvent.setup();
    searchBooksMock.mockImplementation(async ({ page = 1 }) => {
      if (page === 2) throw new Error('도서 검색에 실패했습니다. (500)');
      return createPage(page, false);
    });
    renderWithProviders(<SearchPage />);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    expect(await screen.findByText('1페이지 도서')).toBeInTheDocument();

    act(() => triggerIntersection());

    expect(await screen.findByText('다음 도서를 불러오지 못했습니다.')).toBeInTheDocument();
    expect(screen.getByText('1페이지 도서')).toBeInTheDocument();

    searchBooksMock.mockImplementation(async ({ page = 1 }) => createPage(page, page === 2));
    await user.click(screen.getByRole('button', { name: '다시 시도' }));

    expect(await screen.findByText('2페이지 도서')).toBeInTheDocument();
  });
});
