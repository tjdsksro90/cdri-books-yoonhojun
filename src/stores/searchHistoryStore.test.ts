import { describe, expect, it } from 'vitest';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';

const STORAGE_KEY = 'book-search-history';
const { addHistory, removeHistory } = useSearchHistoryStore.getState();
const getHistory = () => useSearchHistoryStore.getState().history;

describe('searchHistoryStore', () => {
  it('최근 검색어가 맨 앞에 오고, 같은 검색어는 중복되지 않는다', () => {
    addHistory('하루키');
    addHistory('노르웨이의 숲');
    addHistory('하루키');

    expect(getHistory()).toEqual(['하루키', '노르웨이의 숲']);
  });

  it('8개가 넘으면 가장 오래된 검색어부터 지운다', () => {
    for (let i = 1; i <= 9; i++) {
      addHistory(`검색어${i}`);
    }

    expect(getHistory()).toHaveLength(8);
    expect(getHistory()[0]).toBe('검색어9');
    expect(getHistory()).not.toContain('검색어1');
  });

  it('검색어를 삭제할 수 있다', () => {
    addHistory('하루키');
    removeHistory('하루키');

    expect(getHistory()).toEqual([]);
  });

  it('localStorage에 저장하고, 다시 불러올 때 저장된 기록을 사용한다', async () => {
    addHistory('하루키');

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).state.history).toEqual(['하루키']);

    // 브라우저를 다시 켠 상황: 메모리 상태를 비우고 localStorage에서 다시 불러옴
    useSearchHistoryStore.setState({ history: [] }, false);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ state: { history: ['하루키'] }, version: 0 }));
    await useSearchHistoryStore.persist.rehydrate();

    expect(getHistory()).toEqual(['하루키']);
  });

  it('저장된 값이 깨져 있으면 빈 기록으로 시작한다', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ state: { history: 'broken' }, version: 0 }));
    await useSearchHistoryStore.persist.rehydrate();

    expect(getHistory()).toEqual([]);
  });
});
