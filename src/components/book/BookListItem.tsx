import { useEffect, useRef, useState } from 'react';
import ChevronDownIcon from '@/components/icons/ChevronDownIcon';
import BookThumbnail from '@/components/book/BookThumbnail';
import { useWishlist } from '@/hooks/useWishlist';
import type { BookItemData } from '@/types/book';

interface BookListItemProps {
  book: BookItemData;
}

function formatPrice(price: number) {
  return `${price.toLocaleString()}원`;
}

function BookListItem({ book }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const isLiked = isWishlisted(book.id);
  const [height, setHeight] = useState<number>();

  const contentRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const hasToggledRef = useRef(false);

  // 내용 높이에 따른 transition 기능 구현
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const observer = new ResizeObserver(() => {
      setHeight(content.offsetHeight);
    });
    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  // 상세보기시 레이아웃이 바뀌면서 버튼이 새로 그려지므로 포커스를 재고정
  useEffect(() => {
    if (hasToggledRef.current) {
      toggleButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleToggle = () => {
    hasToggledRef.current = true;
    setIsOpen((prev) => !prev);
  };

  const toggleButton = (
    <button
      ref={toggleButtonRef}
      type="button"
      aria-expanded={isOpen}
      onClick={handleToggle}
      className="flex h-12 flex-1 items-center justify-center gap-[5px] rounded-lg bg-light-gray text-caption text-text-secondary md:w-[115px] md:flex-none"
    >
      상세보기
      <ChevronDownIcon className={`text-ui-gray ${isOpen ? 'rotate-180' : ''}`} />
    </button>
  );

  const renderPurchaseLink = (widthClassName: string) => (
    <a
      href={book.url}
      target="_blank"
      rel="noreferrer"
      className={`flex h-12 flex-1 items-center justify-center rounded-lg bg-primary text-caption text-white md:flex-none ${widthClassName}`}
    >
      구매하기
    </a>
  );

  const collapsedContent = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 md:h-25 md:flex-nowrap md:gap-0 md:py-0 md:pr-4 md:pl-12">
      <BookThumbnail
        src={book.thumbnail}
        title={book.title}
        isLiked={isLiked}
        onToggleLike={() => toggleWishlist(book)}
        size="small"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2 md:ml-12 md:flex-row md:items-center md:gap-4">
        <h3 className="truncate text-title3 text-text-primary">{book.title}</h3>
        <p className="shrink-0 text-body2 text-text-secondary">{book.author}</p>
      </div>

      <p className="shrink-0 text-title3 text-text-primary md:ml-6">{formatPrice(book.salePrice ?? book.price)}</p>

      <div className="flex w-full gap-2 md:ml-14 md:w-auto">
        {renderPurchaseLink('md:w-[115px]')}
        {toggleButton}
      </div>
    </div>
  );

  const detailContent = (
    <div className="flex flex-col gap-6 py-4 md:grid md:grid-cols-[210px_360px_1fr] md:grid-rows-[auto_1fr_auto] md:gap-x-8 md:gap-y-0 md:pt-6 md:pr-4 md:pb-10 md:pl-[54px]">
      <div className="flex justify-end md:col-start-3 md:row-start-1 md:mt-0.5">{toggleButton}</div>

      <div className="self-center md:col-start-1 md:row-span-3 md:row-start-1 md:self-start">
        <BookThumbnail
          src={book.thumbnail}
          title={book.title}
          isLiked={isLiked}
          onToggleLike={() => toggleWishlist(book)}
          size="large"
        />
      </div>

      <div className="md:col-start-2 md:row-span-3 md:row-start-1 md:pt-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3 className="text-[18px] leading-[26px] font-bold text-text-primary">{book.title}</h3>
          <p className="text-[14px] leading-[22px] font-medium text-text-subtitle">{book.author}</p>
        </div>

        <h4 className="mt-4 text-[14px] leading-[26px] font-bold text-text-primary">책 소개</h4>
        <p className="mt-3 text-small leading-4 text-text-primary">{book.description}</p>
      </div>

      <div className="flex flex-col items-end md:col-start-3 md:row-start-3">
        <dl className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <dt className="text-small leading-[22px] text-text-subtitle">원가</dt>
            <dd
              className={`text-[18px] leading-[26px] text-text-primary ${
                book.salePrice ? 'font-[350] line-through' : 'font-bold'
              }`}
            >
              {formatPrice(book.price)}
            </dd>
          </div>

          {book.salePrice && (
            <div className="flex items-center gap-2">
              <dt className="text-small leading-[22px] text-text-subtitle">할인가</dt>
              <dd className="text-[18px] leading-[26px] font-bold text-text-primary">{formatPrice(book.salePrice)}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7 flex w-full md:w-auto">{renderPurchaseLink('md:w-60')}</div>
      </div>
    </div>
  );

  return (
    <li
      style={{ height }}
      className="overflow-hidden transition-[height] duration-300 ease-in-out motion-reduce:transition-none"
    >
      <div ref={contentRef} className="border-b border-divider">
        <div key={isOpen ? 'open' : 'closed'} className="animate-fade-in motion-reduce:animate-none">
          {isOpen ? detailContent : collapsedContent}
        </div>
      </div>
    </li>
  );
}

export default BookListItem;
