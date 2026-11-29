import { useQuery } from '@tanstack/react-query';
import { searchBooks } from '@/api/book';
import { toBookItem } from '@/utils/toBookItem';

export function useBookSearch(query: string) {
  return useQuery({
    queryKey: ['books', query],
    queryFn: () => searchBooks({ query }),
    enabled: query.length > 0,
    select: (data) => ({
      totalCount: data.meta.total_count,
      books: data.documents.map(toBookItem),
    }),
  });
}
