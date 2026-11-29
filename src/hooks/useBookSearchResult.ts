import { useBookSearch } from '@/hooks/useBookSearch';
import { useSearchStore } from '@/stores/searchStore';
import type { BookSearchParams } from '@/types/book';

export function useBookSearchResult() {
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

  const search = (params: BookSearchParams) => {
    const isSameSearch = params.query === searchParams?.query && params.target === searchParams?.target;

    if (isError && isSameSearch) {
      if (!isFetching) void refetch();
      return;
    }
    setSearchParams(params);
  };

  return {
    books: data?.books ?? [],
    totalCount: data?.totalCount ?? 0,
    isLoading,
    isError: isError && !data,
    search,
    loadMore: {
      hasMore: hasNextPage,
      onLoadMore: fetchNextPage,
      isLoadingMore: isFetchingNextPage,
      isLoadMoreError: isFetchNextPageError,
    },
  };
}
