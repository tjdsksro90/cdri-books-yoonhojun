import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { searchBooks } from '@/api/book';
import SearchPage from '@/pages/SearchPage';
import { triggerIntersection } from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/utils';
import type { Book, BookSearchResponse } from '@/types/book';

const renderCounts = new Map<string, number>();

vi.mock('@/components/book/BookThumbnail', () => ({
  default: ({ title, onToggleLike }: { title: string; onToggleLike: () => void }) => {
    renderCounts.set(title, (renderCounts.get(title) ?? 0) + 1);
    return (
      <button type="button" onClick={onToggleLike}>
        {title} 하트
      </button>
    );
  },
}));

vi.mock('@/api/book', () => ({
  searchBooks: vi.fn(),
}));

const createBook = (index: number): Book => ({
  title: `도서 ${index}`,
  contents: '책 소개',
  url: `https://example.com/${index}`,
  isbn: `isbn-${index}`,
  datetime: '',
  authors: ['저자'],
  publisher: '출판사',
  translators: [],
  price: 10000,
  sale_price: 9000,
  thumbnail: '',
  status: '',
});

const createPage = (page: number): BookSearchResponse => ({
  meta: { total_count: 20, pageable_count: 20, is_end: page === 2 },
  documents: Array.from({ length: 10 }, (_, index) => createBook((page - 1) * 10 + index + 1)),
});

const countsOf = (titles: string[]) => titles.map((title) => renderCounts.get(title) ?? 0);
const firstPageTitles = Array.from({ length: 10 }, (_, index) => `도서 ${index + 1}`);

async function searchFirstPage() {
  const user = userEvent.setup();
  renderWithProviders(<SearchPage />);
  await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
  await screen.findByText('도서 10');
  return user;
}

beforeEach(() => {
  renderCounts.clear();
  vi.mocked(searchBooks).mockReset();
  vi.mocked(searchBooks).mockImplementation(async ({ page = 1 }) => createPage(page));
});

describe('SearchPage 리렌더링', () => {
  it('검색창에 입력해도 도서 목록은 다시 렌더링되지 않는다', async () => {
    const user = await searchFirstPage();
    const before = countsOf(firstPageTitles);

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '무라카미');

    expect(countsOf(firstPageTitles)).toEqual(before);
  });

  it('하트를 누르면 해당 도서만 다시 렌더링된다', async () => {
    const user = await searchFirstPage();
    const before = countsOf(firstPageTitles);

    await user.click(screen.getByRole('button', { name: '도서 3 하트' }));

    const after = countsOf(firstPageTitles);
    expect(after[2]).toBe(before[2] + 1);
    expect(after.filter((count, index) => count !== before[index])).toHaveLength(1);
  });

  it('다음 페이지를 불러와도 이미 보이는 도서는 다시 렌더링되지 않는다', async () => {
    await searchFirstPage();
    const before = countsOf(firstPageTitles);

    act(() => triggerIntersection());
    await screen.findByText('도서 20');

    expect(countsOf(firstPageTitles)).toEqual(before);
  });

  it('검색 한 번과 다음 페이지 한 번에 API를 각각 한 번씩만 호출한다', async () => {
    await searchFirstPage();
    expect(searchBooks).toHaveBeenCalledTimes(1);

    act(() => triggerIntersection());
    await screen.findByText('도서 20');

    expect(searchBooks).toHaveBeenCalledTimes(2);
  });
});
