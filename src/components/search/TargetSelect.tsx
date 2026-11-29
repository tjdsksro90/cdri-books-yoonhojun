import { useEffect, useRef, useState } from 'react';
import ChevronDownIcon from '@/components/icons/ChevronDownIcon';
import type { SearchTarget } from '@/types/book';

const TARGET_OPTIONS: { value: SearchTarget; label: string }[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
];

interface TargetSelectProps {
  value: SearchTarget;
  onChange: (value: SearchTarget) => void;
}

function TargetSelect({ value, onChange }: TargetSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // 셀렉트 밖(팝업 안의 입력칸 등)을 누르면 옵션 목록을 닫음
  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleMouseDown);

    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isOpen]);

  const selected = TARGET_OPTIONS.find((option) => option.value === value);
  const options = TARGET_OPTIONS.filter((option) => option.value !== value);

  const handleSelect = (target: SearchTarget) => {
    onChange(target);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-25 shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`검색 조건: ${selected?.label}`}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsOpen(false);
        }}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-1 pl-2 text-body2-bold text-text-primary"
      >
        {selected?.label}
        <span className="flex size-5 items-center justify-center">
          <ChevronDownIcon className={`text-ui-gray transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </span>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="검색 조건"
          className="absolute top-full left-0 z-10 mt-1.5 w-full bg-white shadow-[0_0_4px_rgba(0,0,0,0.25)]"
        >
          {options.map((option) => (
            <li key={option.value} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => handleSelect(option.value)}
                className="flex h-[30px] w-full items-center pl-2 text-body2 text-text-subtitle hover:bg-light-gray"
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TargetSelect;
