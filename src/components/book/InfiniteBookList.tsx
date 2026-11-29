import BookList from '@/components/book/BookList';
import BookListSkeleton from '@/components/book/BookListSkeleton';
import Button from '@/components/common/Button';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import type { BookItemData } from '@/types/book';

interface InfiniteBookListProps {
  books: BookItemData[];
  hasMore: boolean;
  onLoadMore: () => void;
  isLoadingMore?: boolean;
  isLoadMoreError?: boolean;
  onRemoveRequest?: (book: BookItemData) => void;
}

function InfiniteBookList({
  books,
  hasMore,
  onLoadMore,
  isLoadingMore = false,
  isLoadMoreError = false,
  onRemoveRequest,
}: InfiniteBookListProps) {
  const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
    onIntersect: onLoadMore,
    enabled: hasMore && !isLoadingMore && !isLoadMoreError,
  });

  return (
    <div className="mt-9">
      <BookList books={books} onRemoveRequest={onRemoveRequest} />

      <div ref={loadMoreRef} aria-hidden="true" />
      {isLoadingMore && <BookListSkeleton count={3} label="다음 도서를 불러오는 중입니다..." />}
      {isLoadMoreError && (
        <div className="flex flex-col items-center gap-3 py-8">
          <p className="text-caption text-text-secondary">다음 도서를 불러오지 못했습니다.</p>
          <Button variant="outline" size="md" onClick={() => onLoadMore()}>
            다시 시도
          </Button>
        </div>
      )}
    </div>
  );
}

export default InfiniteBookList;
