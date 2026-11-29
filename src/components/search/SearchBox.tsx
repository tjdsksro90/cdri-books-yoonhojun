import { useId, useState, type FocusEvent, type FormEvent, type KeyboardEvent } from 'react';
import SearchIcon from '@/components/icons/SearchIcon';
import SearchHistory from '@/components/search/SearchHistory';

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
  const [isOpen, setIsOpen] = useState(false);
  const errorId = useId();
  const historyHelpId = useId();
  const [announcement, setAnnouncement] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const isHistoryOpen = isOpen && history.length > 0 && !hasError;

  const openHistory = () => {
    setAnnouncement('');
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const closeHistory = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const search = (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) {
      onErrorChange(true);
      closeHistory();
      return;
    }

    onErrorChange(false);
    onValueChange(trimmed);
    onSearch(trimmed);
    closeHistory();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    search(activeIndex >= 0 ? history[activeIndex] : value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Escape') {
      closeHistory();
      return;
    }

    if (event.key === 'Delete' && isHistoryOpen && activeIndex >= 0 && history[activeIndex] !== undefined) {
      event.preventDefault();
      handleRemove(history[activeIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (!isHistoryOpen) {
        openHistory();
        return;
      }
      setActiveIndex((prev) => (prev + 1) % history.length);
    }

    if (event.key === 'ArrowUp' && isHistoryOpen) {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? history.length - 1 : prev - 1));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      closeHistory();
    }
  };

  const handleRemove = (keyword: string) => {
    onRemoveHistory(keyword);
    setActiveIndex(-1);
    setAnnouncement(`${keyword} 검색 기록을 삭제했습니다.`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} onBlur={handleBlur} className="relative flex-1 md:w-120 md:flex-none">
      <label
        className={`flex h-[50px] items-center gap-[11px] bg-light-gray p-2.5 ${
          isHistoryOpen ? 'rounded-t-3xl' : 'rounded-full'
        } ${hasError ? 'ring-1 ring-red' : ''}`}
      >
        <SearchIcon className="shrink-0 text-text-primary" />
        <input
          type="text"
          role="combobox"
          aria-label="검색어"
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : isHistoryOpen ? historyHelpId : undefined}
          aria-expanded={isHistoryOpen}
          aria-controls={HISTORY_LIST_ID}
          aria-activedescendant={activeIndex >= 0 ? `${HISTORY_LIST_ID}-${activeIndex}` : undefined}
          autoComplete="off"
          value={value}
          onChange={(event) => {
            onErrorChange(false);
            onValueChange(event.target.value);
            setActiveIndex(-1);
          }}
          onFocus={openHistory}
          onClick={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="검색어를 입력하세요"
          className="w-full bg-transparent text-caption text-black outline-none placeholder:text-text-subtitle"
        />
      </label>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>

      {hasError && (
        <p id={errorId} role="alert" className="absolute top-full left-3 mt-1 text-body2 leading-5 text-red">
          검색어를 입력해주세요.
        </p>
      )}

      {isHistoryOpen && (
        <div className="absolute top-full left-0 z-10 w-full rounded-b-3xl bg-light-gray">
          <SearchHistory
            id={HISTORY_LIST_ID}
            history={history}
            activeIndex={activeIndex}
            onSelect={search}
            onRemove={handleRemove}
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
