import BookList from '@/components/book/BookList';
import BookListSkeleton from '@/components/book/BookListSkeleton';
import EmptyState from '@/components/common/EmptyState';
import ResultCount from '@/components/common/ResultCount';
import BookSearchForm from '@/components/search/BookSearchForm';
import { useBookSearch } from '@/hooks/useBookSearch';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { useSearchStore } from '@/stores/searchStore';
import type { BookSearchParams } from '@/types/book';

function SearchPage() {
  const searchParams = useSearchStore((state) => state.searchParams);
  const setSearchParams = useSearchStore((state) => state.setSearchParams);
  const {
    data,
    isLoading,
    isError,
    isFetching,
    isFetchNextPageError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearch(searchParams);

  const handleSearch = (params: BookSearchParams) => {
    if (isError && params.query === searchParams?.query && params.target === searchParams?.target) {
      if (!isFetching) void refetch();
      return;
    }
    setSearchParams(params);
  };

  const books = data?.books ?? [];

  const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
    onIntersect: fetchNextPage,
    enabled: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  });

  const renderResult = () => {
    if (isLoading) {
      return (
        <div className="mt-9">
          <BookListSkeleton />
        </div>
      );
    }

    if (isError && !data) {
      return (
        <div className="my-20 md:my-30">
          <EmptyState message="검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." />
        </div>
      );
    }

    if (books.length === 0) {
      return (
        <div className="my-20 md:my-30">
          <EmptyState message="검색된 결과가 없습니다." />
        </div>
      );
    }

    return (
      <div className="mt-9">
        <BookList books={books} />

        <div ref={loadMoreRef} aria-hidden="true" />
        {isFetchingNextPage && <BookListSkeleton count={3} label="다음 도서를 불러오는 중입니다..." />}
        {isFetchNextPageError && (
          <div className="flex flex-col items-center gap-3 py-8">
            <p className="text-caption text-text-secondary">다음 도서를 불러오지 못했습니다.</p>
            <button
              type="button"
              onClick={() => fetchNextPage()}
              className="rounded-lg border border-text-subtitle px-4 py-2 text-body2 text-text-secondary"
            >
              다시 시도
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section>
      <h1 className="text-title2 text-text-title">도서 검색</h1>

      <div className="mt-7">
        <BookSearchForm onSearch={handleSearch} />
      </div>

      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} />
      </div>

      {renderResult()}
    </section>
  );
}

export default SearchPage;
