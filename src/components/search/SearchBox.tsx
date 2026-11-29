import { useId, type FocusEvent, type FormEvent } from 'react';
import SearchIcon from '@/components/icons/SearchIcon';
import SearchHistory from '@/components/search/SearchHistory';
import { useSearchHistoryNavigation } from '@/hooks/useSearchHistoryNavigation';

interface SearchBoxProps {
  value: string;
  onValueChange: (value: string) => void;
  onSearch: (keyword: string) => void;
  history: string[];
  onRemoveHistory: (keyword: string) => void;
  hasError: boolean;
  onErrorChange: (hasError: boolean) => void;
}

const HISTORY_LIST_ID = 'search-history-list';

function SearchBox({
  value,
  onValueChange,
  onSearch,
  history,
  onRemoveHistory,
  hasError,
  onErrorChange,
}: SearchBoxProps) {
  const errorId = useId();
  const historyHelpId = useId();
  const navigation = useSearchHistoryNavigation({ history, hasError, onRemove: onRemoveHistory });

  const search = (keyword: string) => {
    const trimmed = keyword.trim();
    navigation.close();

    if (!trimmed) {
      onErrorChange(true);
      return;
    }

    onErrorChange(false);
    onValueChange(trimmed);
    onSearch(trimmed);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    search(navigation.activeKeyword ?? value);
  };

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) navigation.close();
  };

  return (
    <form role="search" onSubmit={handleSubmit} onBlur={handleBlur} className="relative flex-1 md:w-120 md:flex-none">
      <label
        className={`flex h-[50px] items-center gap-[11px] bg-light-gray p-2.5 ${
          navigation.isHistoryOpen ? 'rounded-t-3xl' : 'rounded-full'
        } ${hasError ? 'ring-1 ring-red' : ''}`}
      >
        <SearchIcon className="shrink-0 text-text-primary" />
        <input
          type="text"
          role="combobox"
          aria-label="검색어"
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : navigation.isHistoryOpen ? historyHelpId : undefined}
          aria-expanded={navigation.isHistoryOpen}
          aria-controls={HISTORY_LIST_ID}
          aria-activedescendant={
            navigation.activeIndex >= 0 ? `${HISTORY_LIST_ID}-${navigation.activeIndex}` : undefined
          }
          autoComplete="off"
          value={value}
          onChange={(event) => {
            onErrorChange(false);
            onValueChange(event.target.value);
            navigation.clearActive();
          }}
          onFocus={navigation.open}
          onClick={navigation.reopen}
          onKeyDown={navigation.handleKeyDown}
          placeholder="검색어를 입력하세요"
          className="w-full bg-transparent text-caption text-black outline-none placeholder:text-text-subtitle"
        />
      </label>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {navigation.announcement}
      </span>

      {hasError && (
        <p id={errorId} role="alert" className="absolute top-full left-3 mt-1 text-body2 leading-5 text-red">
          검색어를 입력해주세요.
        </p>
      )}

      {navigation.isHistoryOpen && (
        <div className="absolute top-full left-0 z-10 w-full rounded-b-3xl bg-light-gray">
          <SearchHistory
            id={HISTORY_LIST_ID}
            history={history}
            activeIndex={navigation.activeIndex}
            onSelect={search}
            onRemove={navigation.remove}
          />
          <p id={historyHelpId} className="sr-only">
            ↑↓ 선택 · Enter 검색 · Delete 기록 삭제
          </p>
        </div>
      )}
    </form>
  );
}

export default SearchBox;
