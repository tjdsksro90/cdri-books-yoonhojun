import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import ChevronDownIcon from '@/components/icons/ChevronDownIcon';
import BookThumbnail from '@/components/book/BookThumbnail';
import { useIsWishlisted, useWishlistStore } from '@/stores/wishlistStore';
import type { BookItemData } from '@/types/book';
import { playFlip } from '@/utils/playFlip';

interface BookListItemProps {
  book: BookItemData;
  onRemoveRequest?: (book: BookItemData) => void;
}

const TRANSITION_DURATION = 300;

function formatPrice(price: number | null) {
  return typeof price === 'number' && Number.isFinite(price) && price >= 0
    ? `${price.toLocaleString()}원`
    : '가격 정보 없음';
}

function BookListItem({ book, onRemoveRequest }: BookListItemProps) {
  const title = book.title?.trim() || '제목 정보 없음';
  const author = book.author?.trim() || '저자 정보 없음';
  const description = book.description?.trim() || '등록된 책 소개가 없습니다.';
  const [isOpen, setIsOpen] = useState(false);
  const [hasToggled, setHasToggled] = useState(false);
  const isLiked = useIsWishlisted(book.id);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const handleToggleLike = () => {
    if (isLiked && onRemoveRequest) onRemoveRequest(book);
    else toggleWishlist(book);
  };

  const itemRef = useRef<HTMLLIElement>(null);
  // 접힘/펼침 두 상태에 모두 있어서 위치를 옮겨 가며 보여줄 요소 (썸네일, 제목·저자)
  const thumbnailRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  // 접힘/펼침 전환 직전의 높이와 위치·크기 (애니메이션 시작 값)
  const prevHeightRef = useRef<number | null>(null);
  const prevRectsRef = useRef<{ thumbnail?: DOMRect; heading?: DOMRect }>({});

  // 펼침/접힘 애니메이션
  // 1. 높이: 애니메이션 동안에만 px로 고정하고, 끝나면 다시 auto로 돌려서
  //    화면 크기가 바뀌어도 내용에 맞게 높이가 자연스럽게 늘어나고 줄어들도록 함
  // 2. 썸네일·제목: 접힘과 펼침은 서로 다른 요소라 그대로 두면 한 번에 바뀌므로
  //    playFlip으로 이전 위치에서 새 위치로 옮겨 가게 함 (썸네일은 크기까지, 제목은 위치만)
  useLayoutEffect(() => {
    const item = itemRef.current;
    const fromHeight = prevHeightRef.current;
    const fromRects = prevRectsRef.current;
    if (!item || fromHeight === null) return;

    prevHeightRef.current = null;
    prevRectsRef.current = {};
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const toHeight = item.offsetHeight;
    item.style.height = `${fromHeight}px`;

    const resetFlips = [
      { element: thumbnailRef.current, fromRect: fromRects.thumbnail, scale: true },
      { element: headingRef.current, fromRect: fromRects.heading, scale: false },
    ].map(({ element, fromRect, scale }) =>
      element && fromRect ? playFlip(element, fromRect, { duration: TRANSITION_DURATION, scale }) : () => {},
    );

    // 시작 높이를 브라우저에 먼저 반영시킨 뒤 목표 높이로 바꿔야 transition이 동작함
    item.getBoundingClientRect();
    item.style.height = `${toHeight}px`;

    const reset = () => {
      item.style.height = '';
      resetFlips.forEach((resetFlip) => resetFlip());
    };
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === item && event.propertyName === 'height') reset();
    };
    // transitionend가 오지 않는 경우를 대비해 시간이 지나면 원래대로 되돌림
    const timer = window.setTimeout(reset, TRANSITION_DURATION + 50);
    item.addEventListener('transitionend', handleTransitionEnd);

    return () => {
      window.clearTimeout(timer);
      item.removeEventListener('transitionend', handleTransitionEnd);
      reset();
    };
  }, [isOpen]);

  // 상세보기시 레이아웃이 바뀌면서 버튼이 새로 그려지므로 포커스를 재고정
  useEffect(() => {
    if (hasToggled) {
      toggleButtonRef.current?.focus();
    }
  }, [isOpen, hasToggled]);

  const handleToggle = () => {
    setHasToggled(true);
    prevHeightRef.current = itemRef.current?.offsetHeight ?? null;
    prevRectsRef.current = {
      thumbnail: thumbnailRef.current?.getBoundingClientRect(),
      heading: headingRef.current?.getBoundingClientRect(),
    };
    setIsOpen((prev) => !prev);
  };

  // 썸네일·제목·상세보기 버튼처럼 두 상태에 모두 있는 요소는 그대로 두고,
  // 한쪽에만 있는 글자·가격·버튼 영역만 서서히 나타나게 해서 전체가 깜빡이지 않도록 함
  const fadeInClassName = hasToggled ? 'animate-fade-in motion-reduce:animate-none' : '';

  const toggleButton = (
    <button
      ref={toggleButtonRef}
      type="button"
      aria-expanded={isOpen}
      onClick={handleToggle}
      className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-[5px] rounded-lg bg-light-gray text-caption text-text-secondary md:w-[115px] md:flex-none"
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

  const collapsedContent = !isOpen && (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 md:h-25 md:flex-nowrap md:gap-0 md:py-0 md:pr-4 md:pl-12">
      <div ref={thumbnailRef} className="shrink-0">
        <BookThumbnail
          src={book.thumbnail}
          title={title}
          isLiked={isLiked}
          onToggleLike={handleToggleLike}
          size="small"
        />
      </div>

      <div ref={headingRef} className="flex min-w-0 flex-1 flex-col gap-2 md:ml-12 md:flex-row md:items-center md:gap-4">
        <h3 className="min-w-0 truncate text-title3 text-text-primary">{title}</h3>
        <p className="truncate text-body2 text-text-secondary md:max-w-[30%] md:shrink-0">{author}</p>
      </div>

      <p className={`shrink-0 text-title3 text-text-primary md:ml-6 ${fadeInClassName}`}>
        {formatPrice(book.salePrice ?? book.price)}
      </p>

      <div className="flex w-full gap-2 md:ml-14 md:w-auto">
        <div className={`flex flex-1 md:flex-none ${fadeInClassName}`}>{renderPurchaseLink('md:w-[115px]')}</div>
        {toggleButton}
      </div>
    </div>
  );

  // 3단 grid(썸네일 210 + 소개 360 + 가격/버튼)는 960px 기준이라 lg(1024px) 이상에서만 사용
  // 그보다 좁은 화면에서는 위에서 아래로 쌓아서 내용이 화면 밖으로 밀리지 않게 함
  const detailContent = isOpen && (
    <div className="flex flex-col gap-6 py-4 lg:grid lg:grid-cols-[210px_360px_1fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-0 lg:pt-6 lg:pr-4 lg:pb-10 lg:pl-[54px]">
      <div className="flex justify-end lg:col-start-3 lg:row-start-1 lg:mt-0.5">{toggleButton}</div>

      <div ref={thumbnailRef} className="self-center lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start">
        <BookThumbnail
          src={book.thumbnail}
          title={title}
          isLiked={isLiked}
          onToggleLike={handleToggleLike}
          size="large"
        />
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
      ref={itemRef}
      className="overflow-hidden border-b border-divider transition-[height] duration-300 ease-in-out motion-reduce:transition-none"
    >
      {isOpen ? detailContent : collapsedContent}
    </li>
  );
}

export default memo(BookListItem);
