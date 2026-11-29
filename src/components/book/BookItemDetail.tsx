import BookPrice from '@/components/book/BookPrice';
import BookThumbnail from '@/components/book/BookThumbnail';
import type { BookItemViewProps } from '@/components/book/BookItemViewProps';
import { ButtonLink } from '@/components/common/Button';

interface BookItemDetailProps extends BookItemViewProps {
  description: string;
}

function BookItemDetail({
  book,
  title,
  author,
  description,
  isLiked,
  onToggleLike,
  toggleButton,
  thumbnailRef,
  headingRef,
  fadeInClassName,
}: BookItemDetailProps) {
  return (
    <div className="flex flex-col gap-6 py-4 lg:grid lg:grid-cols-[210px_360px_1fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-0 lg:pt-6 lg:pr-4 lg:pb-10 lg:pl-[54px]">
      <div className="flex justify-end lg:col-start-3 lg:row-start-1 lg:mt-0.5">{toggleButton}</div>

      <div ref={thumbnailRef} className="self-center lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start">
        <BookThumbnail src={book.thumbnail} title={title} isLiked={isLiked} onToggleLike={onToggleLike} size="large" />
      </div>

      <div className="min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:pt-5">
        <div ref={headingRef} className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3 className="text-[18px] leading-[26px] font-bold break-keep text-text-primary">{title}</h3>
          <p className="text-[14px] leading-[22px] font-medium text-text-subtitle">{author}</p>
        </div>

        <div className={fadeInClassName}>
          <h4 className="mt-4 text-[14px] leading-[26px] font-bold text-text-primary">책 소개</h4>
          <p className="mt-3 text-small leading-4 break-all text-text-primary">{description}</p>
        </div>
      </div>

      <div className={`flex flex-col items-end lg:col-start-3 lg:row-start-3 ${fadeInClassName}`}>
        <BookPrice price={book.price} salePrice={book.salePrice} />

        <div className="mt-7 flex w-full md:w-auto">
          <ButtonLink href={book.url} target="_blank" rel="noreferrer" className="flex-1 md:w-60 md:flex-none">
            구매하기
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export default BookItemDetail;
