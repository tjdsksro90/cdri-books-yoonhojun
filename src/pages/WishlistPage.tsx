import { useRef, useState } from 'react';
import InfiniteBookList from '@/components/book/InfiniteBookList';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
import { usePagination } from '@/hooks/usePagination';
import { useWishlistStore } from '@/stores/wishlistStore';
import type { BookItemData } from '@/types/book';
import { getDisplayTitle } from '@/utils/bookText';

const PAGE_SIZE = 10;

function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.wishlist);
  const removeWishlist = useWishlistStore((state) => state.removeWishlist);
  const { visibleItems, ...pagination } = usePagination(wishlist, PAGE_SIZE);
  const [pendingBook, setPendingBook] = useState<BookItemData | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  return (
    <section>
      <PageHeader title="내가 찜한 책" countLabel="찜한 책" count={wishlist.length} titleRef={headingRef} />

      {wishlist.length === 0 ? (
        <EmptyState message="찜한 책이 없습니다." />
      ) : (
        <InfiniteBookList books={visibleItems} {...pagination} onRemoveRequest={setPendingBook} />
      )}
      {pendingBook && (
        <ConfirmDialog
          title="이 책을 찜 목록에서 삭제할까요?"
          description={getDisplayTitle(pendingBook.title)}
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
