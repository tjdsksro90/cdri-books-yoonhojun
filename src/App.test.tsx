import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import App from '@/App';
import { searchBooks } from '@/api/book';
import { renderWithProviders } from '@/test/utils';

vi.mock('@/api/book', () => ({
  searchBooks: vi.fn(),
}));

function renderApp(path = '/') {
  return renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App 라우팅', () => {
  it('/ 경로에서 도서 검색 페이지를 보여준다', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { level: 1, name: '도서 검색' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '도서 검색' })).toHaveAttribute('aria-current', 'page');
  });

  it('/wishlist 경로에서 내가 찜한 책 페이지를 보여준다', () => {
    renderApp('/wishlist');

    expect(screen.getByRole('heading', { level: 1, name: '내가 찜한 책' })).toBeInTheDocument();
  });

  it('헤더 탭을 클릭하면 해당 페이지로 이동한다', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }));

    expect(screen.getByRole('heading', { level: 1, name: '내가 찜한 책' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '내가 찜한 책' })).toHaveAttribute('aria-current', 'page');
  });

  it('찜 화면에 갔다가 돌아와도 검색어와 검색 결과가 유지된다', async () => {
    const user = userEvent.setup();
    vi.mocked(searchBooks).mockResolvedValue({
      meta: { total_count: 1, pageable_count: 1, is_end: true },
      documents: [
        {
          title: '노르웨이의 숲',
          contents: '책 소개',
          url: 'https://search.daum.net/book1',
          isbn: '8937434482',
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
    });
    renderApp('/');

    await user.type(screen.getByRole('combobox', { name: '검색어' }), '하루키{Enter}');
    expect(await screen.findByText('노르웨이의 숲')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }));
    await user.click(screen.getByRole('link', { name: '도서 검색' }));

    expect(screen.getByText('노르웨이의 숲')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: '검색어' })).toHaveValue('하루키');
  });
});
