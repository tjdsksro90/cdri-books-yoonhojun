import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import BookSearchForm from '@/components/search/BookSearchForm';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';

function setup(history: string[] = []) {
  useSearchHistoryStore.setState({ history });

  const onSearch = vi.fn();
  const user = userEvent.setup();
  render(<BookSearchForm onSearch={onSearch} />);

  return { onSearch, user, input: screen.getByRole('combobox', { name: '검색어' }) };
}

describe('BookSearchForm - 검색 기록', () => {
  it('화살표로 선택한 기록을 Delete로 삭제하고 입력값과 포커스를 유지한다', async () => {
    const { user, input, onSearch } = setup(['하루키', '민음사']);
    await user.type(input, '입력 중');
    expect(input).toHaveAccessibleDescription('↑↓ 선택 · Enter 검색 · Delete 기록 삭제');
    await user.keyboard('{ArrowDown}{Delete}');

    expect(useSearchHistoryStore.getState().history).toEqual(['민음사']);
    expect(JSON.parse(localStorage.getItem('book-search-history')!).state.history).toEqual(['민음사']);
    expect(screen.queryByRole('option', { name: '하루키' })).not.toBeInTheDocument();
    expect(screen.getByText('하루키 검색 기록을 삭제했습니다.')).toBeInTheDocument();
    expect(input).toHaveValue('입력 중');
    expect(input).toHaveFocus();
    expect(input).not.toHaveAttribute('aria-activedescendant');
    expect(onSearch).not.toHaveBeenCalled();

    await user.keyboard('{ArrowDown}{Enter}');
    expect(onSearch).toHaveBeenCalledWith({ query: '민음사' });
  });

  it('마지막 기록을 키보드로 삭제하면 목록을 닫는다', async () => {
    const { user, input, onSearch } = setup(['하루키']);
    await user.click(input);
    await user.keyboard('{ArrowDown}{Delete}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).toHaveFocus();
    await user.type(input, '새 검색어{Enter}');
    expect(onSearch).toHaveBeenCalledWith({ query: '새 검색어' });
  });

  it('기록을 선택하지 않은 Delete는 원래 입력 편집 동작을 유지한다', async () => {
    const { user, input, onSearch } = setup(['하루키']);
    await user.type(input, 'abc');
    await user.keyboard('{Home}{Delete}');
    expect(input).toHaveValue('bc');
    expect(useSearchHistoryStore.getState().history).toEqual(['하루키']);
    expect(onSearch).not.toHaveBeenCalled();
  });

  it.each(['', '   '])('빈 검색어(%j)는 오류를 표시하고 입력하면 해제한다', async (value) => {
    const { user, input, onSearch } = setup(['기존 기록']);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await user.type(input, `${value}{Enter}`);
    expect(onSearch).not.toHaveBeenCalled();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('검색어를 입력해주세요.');
    expect(screen.getByRole('alert')).toHaveTextContent('검색어를 입력해주세요.');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(useSearchHistoryStore.getState().history).toEqual(['기존 기록']);
    await user.type(input, '책');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('검색창을 누르면 저장된 검색 기록을 보여준다', async () => {
    const { user, input } = setup(['하루키', '노르웨이의 숲']);

    expect(screen.queryByRole('listbox', { name: '최근 검색어' })).not.toBeInTheDocument();

    await user.click(input);

    expect(screen.getByRole('listbox', { name: '최근 검색어' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '하루키' })).toBeInTheDocument();
  });

  it('검색 기록을 누르면 해당 검색어로 검색한다', async () => {
    const { user, input, onSearch } = setup(['하루키']);

    await user.click(input);
    await user.click(screen.getByRole('option', { name: '하루키' }));

    expect(onSearch).toHaveBeenCalledWith({ query: '하루키' });
    expect(input).toHaveValue('하루키');
  });

  it('X 버튼으로 검색 기록을 삭제한다', async () => {
    const { user, input } = setup(['하루키', '노르웨이의 숲']);

    await user.click(input);
    await user.click(screen.getByRole('button', { name: '하루키 검색 기록 삭제' }));

    expect(screen.queryByRole('option', { name: '하루키' })).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: '노르웨이의 숲' })).toBeInTheDocument();
  });

  it('검색 후 포커스가 남아 있는 검색창을 다시 누르면 검색 기록이 열린다', async () => {
    const { user, input } = setup(['하루키']);

    await user.type(input, '노르웨이의 숲{Enter}');
    expect(screen.queryByRole('listbox', { name: '최근 검색어' })).not.toBeInTheDocument();
    expect(input).toHaveFocus();

    await user.click(input);

    expect(screen.getByRole('listbox', { name: '최근 검색어' })).toBeInTheDocument();
  });

  it('아래 화살표로 검색 기록을 열고, 화살표로 고른 뒤 Enter로 검색한다', async () => {
    const { user, input, onSearch } = setup(['하루키', '노르웨이의 숲']);

    await user.click(input);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox', { name: '최근 검색어' })).not.toBeInTheDocument();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox', { name: '최근 검색어' })).toBeInTheDocument();

    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('option', { name: '노르웨이의 숲' })).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Enter}');
    expect(onSearch).toHaveBeenCalledWith({ query: '노르웨이의 숲' });
  });

  it('검색 기록 행의 빈 공간을 눌러도 검색하고, X는 검색하지 않고 삭제만 한다', async () => {
    const { user, input, onSearch } = setup(['하루키', '노르웨이의 숲']);

    await user.click(input);
    await user.click(screen.getByRole('button', { name: '노르웨이의 숲 검색 기록 삭제' }));

    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.queryByRole('option', { name: '노르웨이의 숲' })).not.toBeInTheDocument();

    // 글자가 아닌 행(li) 자체를 클릭
    await user.click(screen.getByRole('option', { name: '하루키' }));

    expect(onSearch).toHaveBeenCalledWith({ query: '하루키' });
  });

  it('화살표로 기록을 고른 뒤 새로 입력하면 입력한 검색어로 검색한다', async () => {
    const { user, input, onSearch } = setup(['하루키']);

    await user.click(input);
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: '하루키' })).toHaveAttribute('aria-selected', 'true');

    await user.type(input, '민음사{Enter}');

    expect(onSearch).toHaveBeenCalledWith({ query: '민음사' });
  });
});

describe('BookSearchForm - 상세 검색', () => {
  it('유효한 상세검색을 제출하면 일반 검색창의 이전 오류도 해제한다', async () => {
    const { user, input, onSearch } = setup();
    await user.type(input, '{Enter}');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.type(screen.getByRole('textbox', { name: '상세 검색어' }), '하루키{Enter}');

    expect(onSearch).toHaveBeenCalledWith({ query: '하루키', target: 'title' });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).toHaveValue('');
  });

  it('상세검색을 열었다가 취소한 경우에는 일반 검색 오류를 유지한다', async () => {
    const { user, input, onSearch } = setup();
    await user.type(input, '{Enter}');
    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.click(screen.getByRole('button', { name: '상세 검색 닫기' }));

    expect(onSearch).not.toHaveBeenCalled();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('검색어를 입력해주세요.');
  });

  it.each(['', '   '])('상세검색의 빈 검색어(%j)는 팝업을 유지하고 오류를 표시한다', async (value) => {
    const { user, onSearch } = setup();
    await user.click(screen.getByRole('button', { name: '상세검색' }));
    const input = screen.getByRole('textbox', { name: '상세 검색어' });
    if (value) await user.type(input, value);
    await user.click(screen.getByRole('button', { name: '검색하기' }));
    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(input).toHaveFocus();
    expect(input).toHaveAccessibleDescription('검색어를 입력해주세요.');
    await user.type(input, '책');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await user.keyboard('{Enter}');
    expect(onSearch).toHaveBeenCalledWith({ query: '책', target: 'title' });
  });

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

  it('상세 검색어도 검색 기록에 남기고, 검색 조건은 저장하지 않는다', async () => {
    const { user } = setup(['하루키']);

    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.click(screen.getByRole('button', { name: '검색 조건: 제목' }));
    await user.click(screen.getByRole('button', { name: '출판사' }));
    await user.type(screen.getByRole('textbox', { name: '상세 검색어' }), '민음사{Enter}');

    expect(JSON.parse(localStorage.getItem('book-search-history')!).state.history).toEqual(['민음사', '하루키']);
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

  it('검색 조건 목록이 열린 상태에서 검색어 입력칸을 누르면 목록이 닫힌다', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: '상세검색' }));
    await user.click(screen.getByRole('button', { name: '검색 조건: 제목' }));
    expect(screen.getByRole('listbox', { name: '검색 조건' })).toBeInTheDocument();

    await user.click(screen.getByRole('textbox', { name: '상세 검색어' }));

    expect(screen.queryByRole('listbox', { name: '검색 조건' })).not.toBeInTheDocument();
  });
});
