import { useState } from 'react';
import { INITIAL_DETAIL, useSearchStore, type DetailCondition } from '@/stores/searchStore';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';
import type { BookSearchParams } from '@/types/book';

// 검색 폼(검색창 + 상세검색 팝업)의 상태와 검색 동작
// 화면(BookSearchForm)과 분리해서, 검색 규칙이 바뀌거나 검색 방식이 늘어나도 이 훅만 고치면 되도록 함
export function useBookSearchForm(onSearch: (params: BookSearchParams) => void) {
  const keyword = useSearchStore((state) => state.keyword);
  const setKeyword = useSearchStore((state) => state.setKeyword);
  const detail = useSearchStore((state) => state.detail);
  const setDetail = useSearchStore((state) => state.setDetail);

  const history = useSearchHistoryStore((state) => state.history);
  const addHistory = useSearchHistoryStore((state) => state.addHistory);
  const removeHistory = useSearchHistoryStore((state) => state.removeHistory);

  // 팝업 열림 여부, 검색창 오류는 이 폼 안에서만 쓰는 UI 상태라 useState로 관리
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [hasKeywordError, setHasKeywordError] = useState(false);

  // 전체 검색과 상세 검색이 공통으로 거치는 검색 실행
  const executeSearch = (params: BookSearchParams) => {
    // 검색 기록에는 검색어만 남기고 검색 조건(제목/저자명/출판사)은 저장하지 않음
    addHistory(params.query);
    setIsDetailOpen(false);
    setHasKeywordError(false);

    // 전체 검색과 상세 검색은 동시에 쓸 수 없어서, 이번에 사용하지 않은 쪽 입력은 초기화
    if (params.target) setKeyword('');
    else setDetail(INITIAL_DETAIL);

    onSearch(params);
  };

  const searchByDetail = () => {
    const query = detail.query.trim();
    if (!query) return;

    executeSearch({ query, target: detail.target });
  };

  return {
    keywordSearch: {
      value: keyword,
      setValue: setKeyword,
      hasError: hasKeywordError,
      setHasError: setHasKeywordError,
      search: (value: string) => executeSearch({ query: value }),
    },
    detailSearch: {
      condition: detail,
      update: (patch: Partial<DetailCondition>) => setDetail({ ...detail, ...patch }),
      isOpen: isDetailOpen,
      toggle: () => setIsDetailOpen((prev) => !prev),
      close: () => setIsDetailOpen(false),
      search: searchByDetail,
    },
    history: {
      items: history,
      remove: removeHistory,
    },
  };
}
