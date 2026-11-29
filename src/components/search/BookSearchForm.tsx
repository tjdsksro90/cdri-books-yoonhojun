import { useState } from 'react';
import DetailSearchPopup from '@/components/search/DetailSearchPopup';
import SearchBox from '@/components/search/SearchBox';
import { INITIAL_DETAIL, useSearchStore } from '@/stores/searchStore';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';
import type { BookSearchParams } from '@/types/book';

interface BookSearchFormProps {
  onSearch: (params: BookSearchParams) => void;
}

function BookSearchForm({ onSearch }: BookSearchFormProps) {
  const keyword = useSearchStore((state) => state.keyword);
  const setKeyword = useSearchStore((state) => state.setKeyword);
  const detail = useSearchStore((state) => state.detail);
  const setDetail = useSearchStore((state) => state.setDetail);

  const history = useSearchHistoryStore((state) => state.history);
  const addHistory = useSearchHistoryStore((state) => state.addHistory);
  const removeHistory = useSearchHistoryStore((state) => state.removeHistory);

  // 팝업 열림 여부는 이 화면 안에서만 쓰는 UI 상태라 useState로 관리
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  // 검색 방식이 바뀔 때도 초기화할 수 있도록 폼에서 오류 상태를 관리한다.
  const [hasKeywordError, setHasKeywordError] = useState(false);

  const handleSearch = (value: string) => {
    addHistory(value);
    setDetail(INITIAL_DETAIL);
    setIsDetailOpen(false);
    onSearch({ query: value });
  };

  const handleDetailSearch = () => {
    const query = detail.query.trim();
    if (!query) return;

    addHistory(query);
    setKeyword('');
    setHasKeywordError(false);
    setIsDetailOpen(false);
    onSearch({ query, target: detail.target });
  };

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <SearchBox
        value={keyword}
        onValueChange={setKeyword}
        onSearch={handleSearch}
        history={history}
        onRemoveHistory={removeHistory}
        hasError={hasKeywordError}
        onErrorChange={setHasKeywordError}
      />

      <div className="relative shrink-0">
        <button
          type="button"
          aria-expanded={isDetailOpen}
          onClick={() => setIsDetailOpen((prev) => !prev)}
          className="rounded-lg border border-text-subtitle px-2.5 py-[5px] text-body2 leading-6 text-text-subtitle"
        >
          상세검색
        </button>

        {isDetailOpen && (
          <DetailSearchPopup
            target={detail.target}
            query={detail.query}
            onTargetChange={(target) => setDetail({ ...detail, target })}
            onQueryChange={(query) => setDetail({ ...detail, query })}
            onSubmit={handleDetailSearch}
            onClose={() => setIsDetailOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default BookSearchForm;
