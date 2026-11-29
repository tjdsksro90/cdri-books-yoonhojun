import { useState } from 'react';
import { INITIAL_DETAIL, useSearchStore, type DetailCondition } from '@/stores/searchStore';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';
import type { BookSearchParams } from '@/types/book';

export function useBookSearchForm(onSearch: (params: BookSearchParams) => void) {
  const keyword = useSearchStore((state) => state.keyword);
  const setKeyword = useSearchStore((state) => state.setKeyword);
  const detail = useSearchStore((state) => state.detail);
  const setDetail = useSearchStore((state) => state.setDetail);

  const history = useSearchHistoryStore((state) => state.history);
  const addHistory = useSearchHistoryStore((state) => state.addHistory);
  const removeHistory = useSearchHistoryStore((state) => state.removeHistory);

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [hasKeywordError, setHasKeywordError] = useState(false);

  const executeSearch = (params: BookSearchParams) => {
    addHistory(params.query);
    setIsDetailOpen(false);
    setHasKeywordError(false);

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
