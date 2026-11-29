import { useState } from 'react';
import BookList from '@/components/book/BookList';
import EmptyState from '@/components/common/EmptyState';
import ResultCount from '@/components/common/ResultCount';
import BookSearchForm from '@/components/search/BookSearchForm';
import { useBookSearch } from '@/hooks/useBookSearch';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import type { BookSearchParams } from '@/types/book';

function SearchPage() {
  const [searchParams, setSearchParams] = useState<BookSearchParams | null>(null);
  const { data, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage } = useBookSearch(searchParams);

  const books = data?.books ?? [];

  const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
    onIntersect: fetchNextPage,
    enabled: hasNextPage && !isFetchingNextPage,
  });

  const renderResult = () => {
    if (isLoading) {
      return <p className="mt-20 text-center text-caption text-text-secondary md:mt-30">검색 중입니다...</p>;
    }

    if (isError) {
      return (
        <div className="mt-20 md:mt-30">
          <EmptyState message="검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." />
        </div>
      );
    }

    if (books.length === 0) {
      return (
        <div className="mt-20 md:mt-30">
          <EmptyState message="검색된 결과가 없습니다." />
        </div>
      );
    }

    return (
      <div className="mt-9">
        <BookList books={books} />

        <div ref={loadMoreRef} aria-hidden="true" />
        {isFetchingNextPage && (
          <p role="status" className="py-8 text-center text-caption text-text-secondary">
            다음 도서를 불러오는 중입니다...
          </p>
        )}
      </div>
    );
  };

  return (
    <section>
      <h1 className="text-title2 text-text-title">도서 검색</h1>

      <div className="mt-7">
        <BookSearchForm onSearch={setSearchParams} />
      </div>

      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} />
      </div>

      {renderResult()}
    </section>
  );
}

export default SearchPage;
