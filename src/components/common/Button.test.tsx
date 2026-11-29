import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Button from '@/components/common/Button';

it('기본적으로 버튼 variant에 맞는 hover 스타일을 적용한다', () => {
  render(<Button variant="outline">다시 시도</Button>);

  expect(screen.getByRole('button', { name: '다시 시도' })).toHaveClass(
    'cursor-pointer',
    'transition-colors',
    'hover:bg-light-gray',
  );
});

it('hover={false}로 기본 hover 스타일을 끌 수 있다', () => {
  render(<Button hover={false}>상세보기</Button>);

  expect(screen.getByRole('button', { name: '상세보기' })).not.toHaveClass('cursor-pointer', 'hover:bg-primary/90');
});

it('비활성화된 버튼은 손 모양 커서와 hover 스타일을 적용하지 않는다', () => {
  render(<Button disabled>검색</Button>);

  expect(screen.getByRole('button', { name: '검색' })).toHaveClass('cursor-not-allowed');
  expect(screen.getByRole('button', { name: '검색' })).not.toHaveClass('cursor-pointer', 'hover:bg-primary/90');
});
