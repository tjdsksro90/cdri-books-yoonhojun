import { create } from 'zustand';
import type { BookSearchParams, SearchTarget } from '@/types/book';

export interface DetailCondition {
  target: SearchTarget;
  query: string;
}

export const INITIAL_DETAIL: DetailCondition = { target: 'title', query: '' };

interface SearchState {
  searchParams: BookSearchParams | null;
  keyword: string;
  detail: DetailCondition;
  setSearchParams: (params: BookSearchParams) => void;
  setKeyword: (keyword: string) => void;
  setDetail: (detail: DetailCondition) => void;
}

const initialState = {
  searchParams: null,
  keyword: '',
  detail: INITIAL_DETAIL,
};

export const useSearchStore = create<SearchState>()((set) => ({
  ...initialState,
  setSearchParams: (searchParams) => set({ searchParams }),
  setKeyword: (keyword) => set({ keyword }),
  setDetail: (detail) => set({ detail }),
}));

export const resetSearchStore = () => useSearchStore.setState(initialState);
