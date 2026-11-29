import DetailSearchPopup from '@/components/search/DetailSearchPopup';
import SearchBox from '@/components/search/SearchBox';
import { useBookSearchForm } from '@/hooks/useBookSearchForm';
import type { BookSearchParams } from '@/types/book';

interface BookSearchFormProps {
  onSearch: (params: BookSearchParams) => void;
}

function BookSearchForm({ onSearch }: BookSearchFormProps) {
  const { keywordSearch, detailSearch, history } = useBookSearchForm(onSearch);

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

      <div className="relative shrink-0">
        <button
          type="button"
          aria-expanded={detailSearch.isOpen}
          onClick={detailSearch.toggle}
          className="rounded-lg border border-text-subtitle px-2.5 py-[5px] text-body2 leading-6 text-text-subtitle"
        >
          상세검색
        </button>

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
