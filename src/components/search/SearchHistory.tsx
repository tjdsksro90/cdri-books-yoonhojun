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
    <ul id={id} role="listbox" aria-label="최근 검색어" className="flex flex-col pt-2 pb-4">
      {history.map((keyword, index) => (
        <li
          key={keyword}
          id={`${id}-${index}`}
          role="option"
          aria-label={keyword}
          aria-selected={index === activeIndex}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(keyword)}
          className={`group flex cursor-pointer items-center justify-between gap-4 py-3 pr-[25px] pl-[51px] ${
            index === activeIndex ? 'text-text-primary' : 'text-text-subtitle hover:text-text-primary'
          }`}
        >
          <span className="min-w-0 truncate text-caption">{keyword}</span>
          <button
            type="button"
            tabIndex={-1}
            onClick={(event) => {
              event.stopPropagation();
              onRemove(keyword);
            }}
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
