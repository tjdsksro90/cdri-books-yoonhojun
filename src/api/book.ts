import type { BookSearchParams, BookSearchResponse } from '@/types/book'

const BOOK_SEARCH_URL = 'https://dapi.kakao.com/v3/search/book'

export const PAGE_SIZE = 10

export async function searchBooks({
  query,
  target,
  page = 1,
  size = PAGE_SIZE,
}: BookSearchParams, signal?: AbortSignal): Promise<BookSearchResponse> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    size: String(size),
  })

  if (target) {
    params.set('target', target)
  }

  const response = await fetch(`${BOOK_SEARCH_URL}?${params}`, {
    signal,
    headers: {
      Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}`,
    },
  })

  if (!response.ok) {
    throw new Error(`도서 검색에 실패했습니다. (${response.status})`)
  }

  return response.json()
}
