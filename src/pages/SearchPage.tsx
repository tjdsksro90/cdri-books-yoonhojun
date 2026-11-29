import BookListSkeleton from '@/components/book/BookListSkeleton';
import InfiniteBookList from '@/components/book/InfiniteBookList';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import PageHeader from '@/components/common/PageHeader';
import BookSearchForm from '@/components/search/BookSearchForm';
import { useBookSearchResult } from '@/hooks/useBookSearchResult';

function SearchPage() {
  const { books, totalCount, isLoading, isError, search, retrySearch, loadMore } = useBookSearchResult();

  const renderResult = () => {
    if (isLoading) {
      return (
        <div className="mt-9">
          <BookListSkeleton />
        </div>
      );
    }

    if (isError) {
      return (
        <EmptyState
          message="검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요."
          action={
            <Button variant="outline" size="md" onClick={retrySearch}>
              다시 시도
            </Button>
          }
        />
      );
    }

    if (books.length === 0) return <EmptyState message="검색된 결과가 없습니다." />;

    return <InfiniteBookList books={books} {...loadMore} />;
  };

  return (
    <section>
      <PageHeader title="도서 검색" countLabel="도서 검색 결과" count={totalCount}>
        <BookSearchForm onSearch={search} />
      </PageHeader>

      {renderResult()}
    </section>
  );
}

export default SearchPage;
