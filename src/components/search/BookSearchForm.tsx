import { useState } from 'react';
import DetailSearchPopup from '@/components/search/DetailSearchPopup';
import SearchBox from '@/components/search/SearchBox';
import { INITIAL_DETAIL, useSearchStore } from '@/stores/searchStore';
import { useSearchHistoryStore } from '@/stores/searchHistoryStore';
import type { BookSearchParams } from '@/types/book';

interface BookSearchFormProps {
  onSearch: (params: BookSearchParams) => void;
}

// 전체 검색(검색창)과 상세 검색(팝업)은 동시에 쓸 수 없어서 한쪽을 검색하면 다른 쪽을 초기화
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

    // 검색 기록에는 검색어만 남기고 검색 조건(제목/저자명/출판사)은 저장하지 않음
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
