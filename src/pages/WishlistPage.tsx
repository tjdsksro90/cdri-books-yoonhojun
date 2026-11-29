import { useRef, useState } from 'react';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import type { BookItemData } from '@/types/book';
import BookList from '@/components/book/BookList';
import EmptyState from '@/components/common/EmptyState';
import ResultCount from '@/components/common/ResultCount';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { useWishlistStore } from '@/stores/wishlistStore';

const PAGE_SIZE = 10;

function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.wishlist);
  const removeWishlist = useWishlistStore((state) => state.removeWishlist);
  const [pendingBook, setPendingBook] = useState<BookItemData | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleBooks = wishlist.slice(0, visibleCount);
  const hasMore = visibleCount < wishlist.length;

  const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
    onIntersect: () => setVisibleCount((prev) => prev + PAGE_SIZE),
    enabled: hasMore,
  });

  return (
    <section>
      <h1 ref={headingRef} tabIndex={-1} className="text-title2 text-text-title">
        내가 찜한 책
      </h1>

      <div className="mt-6">
        <ResultCount label="찜한 책" count={wishlist.length} />
      </div>

      {wishlist.length === 0 ? (
        <div className="my-20 md:my-30">
          <EmptyState message="찜한 책이 없습니다." />
        </div>
      ) : (
        <div className="mt-9">
          <BookList books={visibleBooks} onRemoveRequest={setPendingBook} />
          <div ref={loadMoreRef} aria-hidden="true" />
        </div>
      )}
      {pendingBook && (
        <ConfirmDialog
          title="이 책을 찜 목록에서 삭제할까요?"
          description={pendingBook.title.trim() || '제목 정보 없음'}
          confirmLabel="찜 해제"
          onCancel={() => setPendingBook(null)}
          onConfirm={() => {
            removeWishlist(pendingBook.id);
            setPendingBook(null);
            headingRef.current?.focus();
          }}
        />
      )}
    </section>
  );
}

export default WishlistPage;
