import { create } from 'zustand';
import type { BookSearchParams, SearchTarget } from '@/types/book';

export interface DetailCondition {
  target: SearchTarget;
  query: string;
}

export const INITIAL_DETAIL: DetailCondition = { target: 'title', query: '' };

interface SearchState {
  // 실제로 검색에 사용된 조건 (React Query의 queryKey로 사용)
  searchParams: BookSearchParams | null;
  // 검색창 입력값
  keyword: string;
  // 상세 검색 팝업의 조건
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

// 검색 화면의 상태를 컴포넌트 밖에 두어서 다른 페이지에 갔다가 돌아와도 유지
// (새로고침하면 초기화되도록 persist는 사용하지 않음)
export const useSearchStore = create<SearchState>()((set) => ({
  ...initialState,
  setSearchParams: (searchParams) => set({ searchParams }),
  setKeyword: (keyword) => set({ keyword }),
  setDetail: (detail) => set({ detail }),
}));

export const resetSearchStore = () => useSearchStore.setState(initialState);
