import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { searchBooks } from '@/api/book';
import type { BookItemData, BookSearchParams, BookSearchResponse } from '@/types/book';
import { toBookItem } from '@/utils/toBookItem';

// 카카오 API는 page를 최대 50까지만 허용
const MAX_PAGE = 50;

// 함수 참조를 유지해 데이터가 그대로인 렌더에서는 변환 결과를 재사용한다.
function selectBooks(data: InfiniteData<BookSearchResponse>) {
  const bookMap = new Map<string, BookItemData>();
  for (const page of data.pages) {
    for (const document of page.documents) {
      const book = toBookItem(document);
      bookMap.set(book.id, book);
    }
  }
  return {
    totalCount: data.pages[0]?.meta.total_count ?? 0,
    books: [...bookMap.values()],
  };
}

export function useBookSearch(params: BookSearchParams | null) {
  return useInfiniteQuery({
    queryKey: ['books', params?.query, params?.target],
    queryFn: ({ pageParam, signal }) => searchBooks({ ...params!, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.meta.is_end || allPages.length >= MAX_PAGE) return undefined;
      return allPages.length + 1;
    },
    enabled: params !== null,
    select: selectBooks,
  });
}
