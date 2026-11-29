import { useQuery } from '@tanstack/react-query';
import { searchBooks } from '@/api/book';
import type { BookSearchParams } from '@/types/book';
import { toBookItem } from '@/utils/toBookItem';

export function useBookSearch(params: BookSearchParams | null) {
  return useQuery({
    queryKey: ['books', params?.query, params?.target],
    queryFn: () => searchBooks(params!),
    // 검색 전에는 요청하지 않음
    enabled: params !== null,
    select: (data) => ({
      totalCount: data.meta.total_count,
      books: data.documents.map(toBookItem),
    }),
  });
}
