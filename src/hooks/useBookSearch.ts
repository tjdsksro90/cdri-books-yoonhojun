import { useInfiniteQuery } from '@tanstack/react-query';
import { searchBooks } from '@/api/book';
import type { BookItemData, BookSearchParams } from '@/types/book';
import { toBookItem } from '@/utils/toBookItem';

// 카카오 API는 page를 최대 50까지만 허용
const MAX_PAGE = 50;

export function useBookSearch(params: BookSearchParams | null) {
  return useInfiniteQuery({
    queryKey: ['books', params?.query, params?.target],
    queryFn: ({ pageParam }) => searchBooks({ ...params!, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.meta.is_end || allPages.length >= MAX_PAGE) return undefined;
      return allPages.length + 1;
    },
    enabled: params !== null,
    select: (data) => {
      // 페이지가 바뀌는 사이 같은 책이 다시 내려올 수 있어서 id 기준으로 중복 제거
      const bookMap = new Map<string, BookItemData>();
      data.pages.flatMap((page) => page.documents.map(toBookItem)).forEach((book) => bookMap.set(book.id, book));

      return {
        totalCount: data.pages[0]?.meta.total_count ?? 0,
        books: [...bookMap.values()],
      };
    },
  });
}
