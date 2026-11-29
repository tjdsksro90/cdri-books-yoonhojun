import { useRef } from 'react';
import Button from '@/components/common/Button';
import DetailSearchPopup from '@/components/search/DetailSearchPopup';
import SearchBox from '@/components/search/SearchBox';
import { useBookSearchForm } from '@/hooks/useBookSearchForm';
import { useClickOutside } from '@/hooks/useClickOutside';
import type { BookSearchParams } from '@/types/book';

interface BookSearchFormProps {
  onSearch: (params: BookSearchParams) => void;
}

function BookSearchForm({ onSearch }: BookSearchFormProps) {
  const { keywordSearch, detailSearch, history } = useBookSearchForm(onSearch);
  const detailSearchRef = useRef<HTMLDivElement>(null);

  useClickOutside(detailSearchRef, detailSearch.close, detailSearch.isOpen);

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <SearchBox
        value={keywordSearch.value}
        onValueChange={keywordSearch.setValue}
        onSearch={keywordSearch.search}
        history={history.items}
        onRemoveHistory={history.remove}
        hasError={keywordSearch.hasError}
        onErrorChange={keywordSearch.setHasError}
      />

      <div ref={detailSearchRef} className="relative shrink-0">
        <Button variant="outline" size="sm" aria-expanded={detailSearch.isOpen} onClick={detailSearch.toggle}>
          상세검색
        </Button>

        {detailSearch.isOpen && (
          <DetailSearchPopup
            target={detailSearch.condition.target}
            query={detailSearch.condition.query}
            onTargetChange={(target) => detailSearch.update({ target })}
            onQueryChange={(query) => detailSearch.update({ query })}
            onSubmit={detailSearch.search}
            onClose={detailSearch.close}
          />
        )}
      </div>
    </div>
  );
}

export default BookSearchForm;
