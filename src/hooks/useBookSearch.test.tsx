import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { useBookSearch } from '@/hooks/useBookSearch';
import type { BookSearchParams } from '@/types/book';

afterEach(() => { vi.unstubAllGlobals(); });

function setup() {
  const signals: AbortSignal[] = [];
  const fetchMock = vi.fn((_url: string, options: RequestInit) => {
    const signal = options.signal as AbortSignal;
    signals.push(signal);
    if (signals.length === 1) {
      return new Promise<Response>((_resolve, reject) => {
        signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
      });
    }
    return Promise.resolve(Response.json({
      meta: { total_count: 0, pageable_count: 0, is_end: true }, documents: [],
    }));
  });
  vi.stubGlobal('fetch', fetchMock);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  const hook = renderHook((params: BookSearchParams) => useBookSearch(params), {
    wrapper, initialProps: { query: '첫 검색어', target: 'title' } as BookSearchParams,
  });
  return { ...hook, signals, fetchMock };
}

it.each<BookSearchParams>([
  { query: '새 검색어', target: 'title' },
  { query: '첫 검색어', target: 'person' },
])('검색 조건이 바뀌면 이전 fetch를 취소하고 새 검색을 완료한다: %j', async (params) => {
  const { result, rerender, signals, fetchMock } = setup();
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  expect(signals[0].aborted).toBe(false);
  rerender(params);
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(signals[0].aborted).toBe(true);
  expect(signals[1].aborted).toBe(false);
  expect(result.current.isError).toBe(false);
  expect(result.current.data).toEqual({ totalCount: 0, books: [] });
  expect(new URL(fetchMock.mock.calls[1][0]).searchParams.get('query')).toBe(params.query);
  expect(new URL(fetchMock.mock.calls[1][0]).searchParams.get('target')).toBe(params.target);
});

it('검색 화면을 떠나면 진행 중인 fetch를 취소한다', async () => {
  const { unmount, signals, fetchMock } = setup();
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  unmount();
  expect(signals[0].aborted).toBe(true);
});
