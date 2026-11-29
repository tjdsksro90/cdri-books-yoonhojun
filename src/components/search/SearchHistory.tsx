import CloseIcon from '@/components/icons/CloseIcon';

interface SearchHistoryProps {
  id: string;
  history: string[];
  activeIndex: number;
  onSelect: (keyword: string) => void;
  onRemove: (keyword: string) => void;
}

function SearchHistory({ id, history, activeIndex, onSelect, onRemove }: SearchHistoryProps) {
  return (
    <ul id={id} role="listbox" aria-label="최근 검색어" className="flex flex-col gap-6 pt-5 pr-[25px] pb-7 pl-[51px]">
      {history.map((keyword, index) => (
        <li
          key={keyword}
          id={`${id}-${index}`}
          role="option"
          aria-selected={index === activeIndex}
          className="flex items-center justify-between gap-4"
        >
          <button
            type="button"
            tabIndex={-1}
            // 클릭 시 input의 포커스가 빠지면서 목록이 먼저 닫히지 않도록 막음
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(keyword)}
            className={`min-w-0 truncate text-left text-caption hover:text-text-primary ${
              index === activeIndex ? 'text-text-primary' : 'text-text-subtitle'
            }`}
          >
            {keyword}
          </button>
          <button
            type="button"
            tabIndex={-1}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onRemove(keyword)}
            aria-label={`${keyword} 검색 기록 삭제`}
            className="-my-1 shrink-0 text-black"
          >
            <CloseIcon className="size-6" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default SearchHistory;
