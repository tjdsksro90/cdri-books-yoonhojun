import { useState } from 'react';

export function usePagination<T>(items: T[], pageSize: number) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  return {
    visibleItems: items.slice(0, visibleCount),
    hasMore: visibleCount < items.length,
    onLoadMore: () => setVisibleCount((prev) => prev + pageSize),
  };
}
