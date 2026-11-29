import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSearchHistory } from '@/hooks/useSearchHistory';

const STORAGE_KEY = 'book-search-history';

describe('useSearchHistory', () => {
  it('최근 검색어가 맨 앞에 오고, 같은 검색어는 중복되지 않는다', () => {
    const { result } = renderHook(() => useSearchHistory());

    act(() => result.current.addHistory('하루키'));
    act(() => result.current.addHistory('노르웨이의 숲'));
    act(() => result.current.addHistory('하루키'));

    expect(result.current.history).toEqual(['하루키', '노르웨이의 숲']);
  });

  it('8개가 넘으면 가장 오래된 검색어부터 지운다', () => {
    const { result } = renderHook(() => useSearchHistory());

    for (let i = 1; i <= 9; i++) {
      act(() => result.current.addHistory(`검색어${i}`));
    }

    expect(result.current.history).toHaveLength(8);
    expect(result.current.history[0]).toBe('검색어9');
    expect(result.current.history).not.toContain('검색어1');
  });

  it('검색어를 삭제할 수 있다', () => {
    const { result } = renderHook(() => useSearchHistory());

    act(() => result.current.addHistory('하루키'));
    act(() => result.current.removeHistory('하루키'));

    expect(result.current.history).toEqual([]);
  });

  it('localStorage에 저장하고, 다시 불러올 때 저장된 기록을 사용한다', () => {
    const first = renderHook(() => useSearchHistory());
    act(() => first.result.current.addHistory('하루키'));

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(['하루키']);

    first.unmount();
    const second = renderHook(() => useSearchHistory());

    expect(second.result.current.history).toEqual(['하루키']);
  });

  it('저장된 값이 깨져 있으면 빈 기록으로 시작한다', () => {
    localStorage.setItem(STORAGE_KEY, '{broken');

    const { result } = renderHook(() => useSearchHistory());

    expect(result.current.history).toEqual([]);
  });
});
