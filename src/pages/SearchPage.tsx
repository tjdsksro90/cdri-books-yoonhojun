import BookList from '@/components/book/BookList';
import BookListSkeleton from '@/components/book/BookListSkeleton';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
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
      return <EmptyState message="검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." />;
    }

    if (books.length === 0) {
      return <EmptyState message="검색된 결과가 없습니다." />;
    }

    return (
      <div className="mt-9">
        <BookList books={books} />

        <div ref={loadMoreRef} aria-hidden="true" />
        {isFetchingNextPage && <BookListSkeleton count={3} label="다음 도서를 불러오는 중입니다..." />}
        {isFetchNextPageError && (
          <div className="flex flex-col items-center gap-3 py-8">
            <p className="text-caption text-text-secondary">다음 도서를 불러오지 못했습니다.</p>
            <Button variant="outline" size="md" onClick={() => fetchNextPage()}>
              다시 시도
            </Button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section>
      <PageHeader title="도서 검색" countLabel="도서 검색 결과" count={data?.totalCount ?? 0}>
        <BookSearchForm onSearch={handleSearch} />
      </PageHeader>

      {renderResult()}
    </section>
  );
}

export default SearchPage;
