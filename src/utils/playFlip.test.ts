import { describe, expect, it, vi } from 'vitest';
import { playFlip } from '@/utils/playFlip';

function createElement(rect: { left: number; top: number; width: number; height: number }) {
  const element = document.createElement('div');
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(DOMRect.fromRect({ x: rect.left, y: rect.top, ...rect }));

  // transform은 바로 다시 ''로 바뀌기 때문에, 중간에 설정된 값을 확인하려고 기록해 둠
  const transformValues: string[] = [];
  Object.defineProperty(element.style, 'transform', {
    configurable: true,
    get: () => transformValues.at(-1) ?? '',
    set: (value: string) => {
      transformValues.push(value);
    },
  });

  return { element, transformValues };
}

describe('playFlip', () => {
  it('이전 위치·크기로 맞춰 둔 뒤 현재 위치로 transform transition을 건다', () => {
    const { element, transformValues } = createElement({ left: 100, top: 50, width: 200, height: 300 });

    playFlip(element, DOMRect.fromRect({ x: 20, y: 10, width: 50, height: 60 }), { duration: 300, scale: true });

    expect(transformValues[0]).toBe('translate(-80px, -40px) scale(0.25, 0.2)');
    expect(transformValues.at(-1)).toBe('');
    expect(element.style.transition).toBe('transform 300ms ease-in-out');
  });

  it('scale이 false면 위치만 이동한다', () => {
    const { element, transformValues } = createElement({ left: 100, top: 50, width: 200, height: 30 });

    playFlip(element, DOMRect.fromRect({ x: 20, y: 10, width: 50, height: 18 }), { duration: 300 });

    expect(transformValues[0]).toBe('translate(-80px, -40px)');
  });

  it('반환된 함수로 애니메이션 스타일을 지운다', () => {
    const { element } = createElement({ left: 0, top: 0, width: 10, height: 10 });

    const reset = playFlip(element, DOMRect.fromRect({ x: 0, y: 0, width: 10, height: 10 }), { duration: 300 });
    reset();

    expect(element.style.transition).toBe('');
    expect(element.style.transformOrigin).toBe('');
  });
});
