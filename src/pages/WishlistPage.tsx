import { useState } from 'react';
import BookList from '@/components/book/BookList';
import EmptyState from '@/components/common/EmptyState';
import ResultCount from '@/components/common/ResultCount';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { useWishlistStore } from '@/stores/wishlistStore';

const PAGE_SIZE = 10;

function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.wishlist);
  // 찜 목록은 이미 전부 가지고 있지만, 검색 결과와 같이 10개씩 나눠서 보여줌
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleBooks = wishlist.slice(0, visibleCount);
  const hasMore = visibleCount < wishlist.length;

  const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
    onIntersect: () => setVisibleCount((prev) => prev + PAGE_SIZE),
    enabled: hasMore,
  });

  return (
    <section>
      <h1 className="text-title2 text-text-title">내가 찜한 책</h1>

      <div className="mt-6">
        <ResultCount label="찜한 책" count={wishlist.length} />
      </div>

      {wishlist.length === 0 ? (
        <div className="mt-20 md:mt-30">
          <EmptyState message="찜한 책이 없습니다." />
        </div>
      ) : (
        <div className="mt-9">
          <BookList books={visibleBooks} />
          <div ref={loadMoreRef} aria-hidden="true" />
        </div>
      )}
    </section>
  );
}

export default WishlistPage;
