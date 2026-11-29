import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_HISTORY = 8;

interface SearchHistoryState {
  history: string[];
  addHistory: (keyword: string) => void;
  removeHistory: (keyword: string) => void;
}

// 검색 기록 (최신순, 최대 8개, localStorage에 저장해서 브라우저를 다시 켜도 유지)
export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      history: [],
      // 같은 검색어는 지우고 맨 앞에 추가, 8개가 넘으면 오래된 것부터 삭제
      addHistory: (keyword) =>
        set((state) => ({
          history: [keyword, ...state.history.filter((item) => item !== keyword)].slice(0, MAX_HISTORY),
        })),
      removeHistory: (keyword) => set((state) => ({ history: state.history.filter((item) => item !== keyword) })),
    }),
    {
      name: 'book-search-history',
      partialize: (state) => ({ history: state.history }),
      // 저장된 값이 깨져 있을 수 있어서 문자열 배열인지 확인 후 반영
      merge: (persisted, current) => {
        const history = (persisted as Partial<SearchHistoryState> | undefined)?.history;
        return {
          ...current,
          history: Array.isArray(history) ? history.filter((item) => typeof item === 'string') : [],
        };
      },
    },
  ),
);
