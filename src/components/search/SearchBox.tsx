import { useState, type FocusEvent, type FormEvent } from 'react';
import SearchIcon from '@/components/icons/SearchIcon';
import SearchHistory from '@/components/search/SearchHistory';

interface SearchBoxProps {
  value: string;
  onValueChange: (value: string) => void;
  onSearch: (keyword: string) => void;
  history: string[];
  onRemoveHistory: (keyword: string) => void;
}

function SearchBox({ value, onValueChange, onSearch, history, onRemoveHistory }: SearchBoxProps) {
  const [isFocused, setIsFocused] = useState(false);

  const isHistoryOpen = isFocused && history.length > 0;

  const search = (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;

    onValueChange(trimmed);
    onSearch(trimmed);
    setIsFocused(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    search(value);
  };

  // 검색창 영역 밖으로 포커스가 나가면 검색 기록을 닫음
  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <form role="search" onSubmit={handleSubmit} onBlur={handleBlur} className="relative flex-1 md:w-120 md:flex-none">
      <label
        className={`flex h-[50px] items-center gap-[11px] bg-light-gray p-2.5 ${
          isHistoryOpen ? 'rounded-t-3xl' : 'rounded-full'
        }`}
      >
        <SearchIcon className="shrink-0 text-text-primary" />
        <input
          type="text"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setIsFocused(false);
          }}
          placeholder="검색어를 입력하세요"
          aria-label="검색어"
          className="w-full bg-transparent text-caption text-black outline-none placeholder:text-text-subtitle"
        />
      </label>

      {isHistoryOpen && (
        <div className="absolute top-full left-0 z-10 w-full rounded-b-3xl bg-light-gray">
          <SearchHistory history={history} onSelect={search} onRemove={onRemoveHistory} />
        </div>
      )}
    </form>
  );
}

export default SearchBox;
