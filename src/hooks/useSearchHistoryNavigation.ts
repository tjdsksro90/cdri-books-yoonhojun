import { useState, type KeyboardEvent } from 'react';

interface UseSearchHistoryNavigationOptions {
  history: string[];
  hasError: boolean;
  onRemove: (keyword: string) => void;
}

export function useSearchHistoryNavigation({ history, hasError, onRemove }: UseSearchHistoryNavigationOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [announcement, setAnnouncement] = useState('');

  const isHistoryOpen = isOpen && history.length > 0 && !hasError;
  const activeKeyword = activeIndex >= 0 ? history[activeIndex] : undefined;

  const open = () => {
    setAnnouncement('');
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const remove = (keyword: string) => {
    onRemove(keyword);
    setActiveIndex(-1);
    setAnnouncement(`${keyword} 검색 기록을 삭제했습니다.`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Escape') {
      close();
      return;
    }

    if (event.key === 'Delete' && isHistoryOpen && activeKeyword !== undefined) {
      event.preventDefault();
      remove(activeKeyword);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isHistoryOpen) {
        open();
        return;
      }
      setActiveIndex((prev) => (prev + 1) % history.length);
    }

    if (event.key === 'ArrowUp' && isHistoryOpen) {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? history.length - 1 : prev - 1));
    }
  };

  return {
    isHistoryOpen,
    activeIndex,
    activeKeyword,
    announcement,
    open,
    close,
    reopen: () => setIsOpen(true),
    clearActive: () => setActiveIndex(-1),
    remove,
    handleKeyDown,
  };
}
