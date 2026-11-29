import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { searchBooks } from '@/api/book'
import type { BookSearchResponse } from '@/types/book'

const mockResponse: BookSearchResponse = {
  meta: { total_count: 1, pageable_count: 1, is_end: true },
  documents: [
    {
      title: '노르웨이의 숲',
      contents: '책 소개',
      url: 'https://search.daum.net/search?w=bookpage',
      isbn: '8937434482 9788937434488',
      datetime: '2017-05-10T00:00:00.000+09:00',
      authors: ['무라카미 하루키'],
      publisher: '민음사',
      translators: ['양억관'],
      price: 16000,
      sale_price: 14400,
      thumbnail: 'https://search1.kakaocdn.net/thumb.jpg',
      status: '정상판매',
    },
  ],
}

const fetchMock = vi.fn()

beforeEach(() => {
  vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('searchBooks', () => {
  it('검색어, 페이지, 사이즈와 인증 헤더로 요청한다', async () => {
    fetchMock.mockResolvedValue(Response.json(mockResponse))

    await searchBooks({ query: '하루키', page: 2 })

    const [url, options] = fetchMock.mock.calls[0]
    const { searchParams } = new URL(url)

    expect(searchParams.get('query')).toBe('하루키')
    expect(searchParams.get('page')).toBe('2')
    expect(searchParams.get('size')).toBe('10')
    expect(searchParams.has('target')).toBe(false)
    expect(options.headers.Authorization).toBe('KakaoAK test-key')
  })

  it('상세 검색 조건이 있으면 target 파라미터를 추가한다', async () => {
    fetchMock.mockResolvedValue(Response.json(mockResponse))

    await searchBooks({ query: '민음사', target: 'publisher' })

    const { searchParams } = new URL(fetchMock.mock.calls[0][0])
    expect(searchParams.get('target')).toBe('publisher')
  })

  it('응답 데이터를 그대로 반환한다', async () => {
    fetchMock.mockResolvedValue(Response.json(mockResponse))

    const result = await searchBooks({ query: '하루키' })

    expect(result).toEqual(mockResponse)
  })

  it('응답이 실패하면 에러를 던진다', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }))

    await expect(searchBooks({ query: '하루키' })).rejects.toThrow(
      '도서 검색에 실패했습니다. (401)',
    )
  })
})
