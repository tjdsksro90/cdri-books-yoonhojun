import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('페이지 제목을 렌더링한다', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: '도서 검색' }),
    ).toBeInTheDocument()
  })
})
