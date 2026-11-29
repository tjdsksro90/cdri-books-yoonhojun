import { memo, useEffect, useRef, useState } from 'react';
import BookItemDetail from '@/components/book/BookItemDetail';
import BookItemSummary from '@/components/book/BookItemSummary';
import Button from '@/components/common/Button';
import ChevronDownIcon from '@/components/icons/ChevronDownIcon';
import { useExpandAnimation } from '@/hooks/useExpandAnimation';
import { useIsWishlisted, useWishlistStore } from '@/stores/wishlistStore';
import type { BookItemData } from '@/types/book';
import { getDisplayAuthor, getDisplayDescription, getDisplayTitle } from '@/utils/bookText';

interface BookListItemProps {
  book: BookItemData;
  onRemoveRequest?: (book: BookItemData) => void;
}

function BookListItem({ book, onRemoveRequest }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasToggled, setHasToggled] = useState(false);
  const isLiked = useIsWishlisted(book.id);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const { itemRef, thumbnailRef, headingRef, captureBeforeToggle } = useExpandAnimation(isOpen);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (hasToggled) toggleButtonRef.current?.focus();
  }, [isOpen, hasToggled]);

  const handleToggle = () => {
    setHasToggled(true);
    captureBeforeToggle();
    setIsOpen((prev) => !prev);
  };

  const handleToggleLike = () => {
    if (isLiked && onRemoveRequest) onRemoveRequest(book);
    else toggleWishlist(book);
  };

  const viewProps = {
    book,
    title: getDisplayTitle(book.title),
    author: getDisplayAuthor(book.author),
    isLiked,
    onToggleLike: handleToggleLike,
    thumbnailRef,
    headingRef,
    fadeInClassName: hasToggled ? 'animate-fade-in motion-reduce:animate-none' : '',
    toggleButton: (
      <Button
        ref={toggleButtonRef}
        variant="gray"
        aria-expanded={isOpen}
        onClick={handleToggle}
        className="flex-1 cursor-pointer gap-[5px] px-0! md:w-[115px] md:flex-none"
      >
        상세보기
        <ChevronDownIcon className={`text-ui-gray ${isOpen ? 'rotate-180' : ''}`} />
      </Button>
    ),
  };

  return (
    <li
      ref={itemRef}
      className="overflow-hidden border-b border-divider transition-[height] duration-300 ease-in-out [contain-intrinsic-size:auto_100px] [content-visibility:auto] motion-reduce:transition-none"
    >
      {isOpen ? (
        <BookItemDetail {...viewProps} description={getDisplayDescription(book.description)} />
      ) : (
        <BookItemSummary {...viewProps} />
      )}
    </li>
  );
}

export default memo(BookListItem);
