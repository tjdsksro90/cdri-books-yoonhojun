import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SearchPage from './SearchPage'

describe('SearchPage 초기 화면', () => {
  it('검색창과 상세검색 버튼을 보여준다', () => {
    render(<SearchPage />)

    expect(
      screen.getByPlaceholderText('검색어를 입력하세요'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '상세검색' })).toBeInTheDocument()
  })

  it('검색 결과 0건과 결과 없음 문구를 보여준다', () => {
    render(<SearchPage />)

    expect(screen.getByText('도서 검색 결과')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('검색된 결과가 없습니다.')).toBeInTheDocument()
  })
})
