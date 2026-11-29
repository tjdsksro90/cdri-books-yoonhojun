import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SearchPage from '@/pages/SearchPage'

describe('SearchPage 초기 화면', () => {
  it('검색창과 상세검색 버튼을 보여준다', () => {
    render(<SearchPage />)

    expect(
      screen.getByPlaceholderText('검색어를 입력하세요'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '상세검색' })).toBeInTheDocument()
  })

  it('더미 데이터 개수와 책 목록을 보여준다', () => {
    render(<SearchPage />)

    expect(screen.getByText('도서 검색 결과')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })
})
