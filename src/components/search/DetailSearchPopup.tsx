import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import CloseIcon from '@/components/icons/CloseIcon';
import TargetSelect from '@/components/search/TargetSelect';
import type { SearchTarget } from '@/types/book';

interface DetailSearchPopupProps {
  target: SearchTarget;
  query: string;
  onTargetChange: (target: SearchTarget) => void;
  onQueryChange: (query: string) => void;
  onSubmit: () => void;
  onClose: () => void;
}

function DetailSearchPopup({
  target,
  query,
  onTargetChange,
  onQueryChange,
  onSubmit,
  onClose,
}: DetailSearchPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasError, setHasError] = useState(false);
  const errorId = useId();

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      const anchor = popupRef.current?.parentElement;
      if (anchor && !anchor.contains(event.target as Node)) onClose();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) {
      setHasError(true);
      inputRef.current?.focus();
      return;
    }
    setHasError(false);
    onSubmit();
  };

  return (
    <div
      ref={popupRef}
      role="dialog"
      aria-label="상세 검색"
      className="absolute top-full right-0 z-20 mt-[15px] w-90 max-w-[calc(100vw-32px)] animate-fade-in rounded-lg bg-white px-6 pt-9 pb-9 shadow-[0_4px_14px_6px_rgba(151,151,151,0.15)] motion-reduce:animate-none md:right-auto md:left-1/2 md:-translate-x-1/2"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="상세 검색 닫기"
        className="absolute top-2 right-2 text-ui-gray"
      >
        <CloseIcon className="size-5" />
      </button>

      <form onSubmit={handleSubmit}>
        <div className="flex gap-1">
          <TargetSelect value={target} onChange={onTargetChange} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setHasError(false);
              onQueryChange(event.target.value);
            }}
            placeholder="검색어 입력"
            aria-label="상세 검색어"
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            autoFocus
            className={`h-9 min-w-0 flex-1 border-b ${hasError ? 'border-red' : 'border-primary'} pl-[9px] text-[14px] leading-[22px] font-medium text-text-primary outline-none placeholder:text-text-subtitle`}
          />
        </div>

        {hasError && (
          <p id={errorId} role="alert" className="mt-2 text-body2 leading-5 text-red">
            검색어를 입력해주세요.
          </p>
        )}

        <button type="submit" className="mt-4 h-9 w-full rounded-lg bg-primary text-body2 text-white">
          검색하기
        </button>
      </form>
    </div>
  );
}

export default DetailSearchPopup;
