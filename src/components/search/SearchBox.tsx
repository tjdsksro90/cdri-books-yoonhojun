import { useState, type FormEvent } from 'react';
import SearchIcon from '@/components/icons/SearchIcon';

interface SearchBoxProps {
  onSearch: (query: string) => void;
}

function SearchBox({ onSearch }: SearchBoxProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = value.trim();
    if (!query) return;

    onSearch(query);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="flex items-center gap-3 md:gap-4">
      <label className="flex h-[50px] flex-1 items-center gap-[11px] rounded-full bg-light-gray p-2.5 md:w-120 md:flex-none">
        <SearchIcon className="shrink-0 text-text-primary" />
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="검색어를 입력하세요"
          aria-label="검색어"
          className="w-full bg-transparent text-caption text-black outline-none placeholder:text-text-subtitle"
        />
      </label>

      <button
        type="button"
        className="shrink-0 rounded-lg border border-text-subtitle px-2.5 py-[5px] text-body2 leading-6 text-text-subtitle"
      >
        상세검색
      </button>
    </form>
  );
}

export default SearchBox;
