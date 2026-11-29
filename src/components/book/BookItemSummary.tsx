import type { ReactNode, Ref } from 'react';
import BookThumbnail from '@/components/book/BookThumbnail';
import { ButtonLink } from '@/components/common/Button';
import type { BookItemData } from '@/types/book';
import { formatPrice } from '@/utils/bookText';

export interface BookItemViewProps {
  book: BookItemData;
  title: string;
  author: string;
  isLiked: boolean;
  onToggleLike: () => void;
  toggleButton: ReactNode;
  thumbnailRef: Ref<HTMLDivElement>;
  headingRef: Ref<HTMLDivElement>;
  fadeInClassName: string;
}

function BookItemSummary({
  book,
  title,
  author,
  isLiked,
  onToggleLike,
  toggleButton,
  thumbnailRef,
  headingRef,
  fadeInClassName,
}: BookItemViewProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 md:h-25 md:flex-nowrap md:gap-0 md:py-0 md:pr-4 md:pl-12">
      <div ref={thumbnailRef} className="shrink-0">
        <BookThumbnail src={book.thumbnail} title={title} isLiked={isLiked} onToggleLike={onToggleLike} size="small" />
      </div>

      <div ref={headingRef} className="flex min-w-0 flex-1 flex-col gap-2 md:ml-12 md:flex-row md:items-center md:gap-4">
        <h3 className="min-w-0 truncate text-title3 text-text-primary">{title}</h3>
        <p className="truncate text-body2 text-text-secondary md:max-w-[30%] md:shrink-0">{author}</p>
      </div>

      <p className={`shrink-0 text-title3 text-text-primary md:ml-6 ${fadeInClassName}`}>
        {formatPrice(book.salePrice ?? book.price)}
      </p>

      <div className="flex w-full gap-2 md:ml-14 md:w-auto">
        <div className={`flex flex-1 md:flex-none ${fadeInClassName}`}>
          <ButtonLink href={book.url} target="_blank" rel="noreferrer" className="flex-1 md:w-[115px] md:flex-none">
            구매하기
          </ButtonLink>
        </div>
        {toggleButton}
      </div>
    </div>
  );
}

export default BookItemSummary;
