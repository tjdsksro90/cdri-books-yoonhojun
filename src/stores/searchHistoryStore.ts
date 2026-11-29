import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_HISTORY = 8;

interface SearchHistoryState {
  history: string[];
  addHistory: (keyword: string) => void;
  removeHistory: (keyword: string) => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      history: [],
      addHistory: (keyword) =>
        set((state) => ({
          history: [keyword, ...state.history.filter((item) => item !== keyword)].slice(0, MAX_HISTORY),
        })),
      removeHistory: (keyword) => set((state) => ({ history: state.history.filter((item) => item !== keyword) })),
    }),
    {
      name: 'book-search-history',
      partialize: (state) => ({ history: state.history }),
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
