import { useState } from 'react';
import DetailSearchPopup from '@/components/search/DetailSearchPopup';
import SearchBox from '@/components/search/SearchBox';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import type { BookSearchParams, SearchTarget } from '@/types/book';

const INITIAL_DETAIL = { target: 'title' as SearchTarget, query: '' };

interface BookSearchFormProps {
  onSearch: (params: BookSearchParams) => void;
}

// 한쪽을 검색하면 다른 쪽을 초기화
function BookSearchForm({ onSearch }: BookSearchFormProps) {
  const [keyword, setKeyword] = useState('');
  const [detail, setDetail] = useState(INITIAL_DETAIL);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { history, addHistory, removeHistory } = useSearchHistory();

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
            onTargetChange={(target) => setDetail((prev) => ({ ...prev, target }))}
            onQueryChange={(query) => setDetail((prev) => ({ ...prev, query }))}
            onSubmit={handleDetailSearch}
            onClose={() => setIsDetailOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default BookSearchForm;
