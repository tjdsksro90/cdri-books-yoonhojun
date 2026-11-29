import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import BookSearchForm from '@/components/search/BookSearchForm';

function setup(history: string[] = []) {
  localStorage.setItem('book-search-history', JSON.stringify(history));

  const onSearch = vi.fn();
  const user = userEvent.setup();
  render(<BookSearchForm onSearch={onSearch} />);

  return { onSearch, user, input: screen.getByRole('textbox', { name: '검색어' }) };
}

describe('BookSearchForm - 검색 기록', () => {
  it('검색창을 누르면 저장된 검색 기록을 보여준다', async () => {
    const { user, input } = setup(['하루키', '노르웨이의 숲']);

    expect(screen.queryByRole('list', { name: '최근 검색어' })).not.toBeInTheDocument();

    await user.click(input);

    expect(screen.getByRole('list', { name: '최근 검색어' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '하루키' })).toBeInTheDocument();
  });

  it('검색 기록을 누르면 해당 검색어로 검색한다', async () => {
    const { user, input, onSearch } = setup(['하루키']);

    await user.click(input);
    await user.click(screen.getByRole('button', { name: '하루키' }));

    expect(onSearch).toHaveBeenCalledWith({ query: '하루키' });
    expect(input).toHaveValue('하루키');
  });

  it('X 버튼으로 검색 기록을 삭제한다', async () => {
    const { user, input } = setup(['하루키', '노르웨이의 숲']);

    await user.click(input);
    await user.click(screen.getByRole('button', { name: '하루키 검색 기록 삭제' }));

    expect(screen.queryByRole('button', { name: '하루키' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: '노르웨이의 숲' })).toBeInTheDocument();
  });
});

describe('BookSearchForm - 상세 검색', () => {
  it('검색 조건과 검색어로 상세 검색하고, 검색창의 검색어는 초기화한다', async () => {
    const { user, input, onSearch } = setup();

    await user.type(input, '하루키');
    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.click(screen.getByRole('button', { name: '검색 조건: 제목' }));
    await user.click(screen.getByRole('button', { name: '저자명' }));
    await user.type(screen.getByRole('textbox', { name: '상세 검색어' }), '무라카미');
    await user.click(screen.getByRole('button', { name: '검색하기' }));

    expect(onSearch).toHaveBeenCalledWith({ query: '무라카미', target: 'person' });
    expect(input).toHaveValue('');
    expect(screen.queryByRole('dialog', { name: '상세 검색' })).not.toBeInTheDocument();
  });

  it('전체 검색을 하면 상세 검색 조건을 초기화한다', async () => {
    const { user, input } = setup();

    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.click(screen.getByRole('button', { name: '검색 조건: 제목' }));
    await user.click(screen.getByRole('button', { name: '출판사' }));
    await user.type(screen.getByRole('textbox', { name: '상세 검색어' }), '민음사');
    await user.click(screen.getByRole('button', { name: '상세 검색 닫기' }));

    await user.type(input, '하루키{Enter}');
    await user.click(screen.getByRole('button', { name: '상세검색' }));

    expect(screen.getByRole('button', { name: '검색 조건: 제목' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: '상세 검색어' })).toHaveValue('');
  });
});
