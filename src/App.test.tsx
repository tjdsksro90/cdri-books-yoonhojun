import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from '@/App';
import { renderWithQueryClient } from '@/test/utils';

function renderApp(path = '/') {
  return renderWithQueryClient(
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
});
