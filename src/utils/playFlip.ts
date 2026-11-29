interface PlayFlipOptions {
  duration: number;
  // true면 위치와 함께 크기도 이전 상태에서 시작 (이미지처럼 크기가 달라지는 요소)
  // false면 위치만 이동 (글자처럼 크기를 늘리면 찌그러져 보이는 요소)
  scale?: boolean;
}

// FLIP 애니메이션: 레이아웃이 바뀌어 새로 그려진 요소를 이전 위치·크기에서 현재 위치로 자연스럽게 이동시킴
// 1. 이전 위치(fromRect)와 현재 위치를 비교해서
// 2. transform으로 이전 위치에 있는 것처럼 맞춰 두고
// 3. transform을 원래대로 돌리면서 transition을 줌
// 반환값은 애니메이션 중 설정한 스타일을 지우는 함수
export function playFlip(element: HTMLElement, fromRect: DOMRect, { duration, scale = false }: PlayFlipOptions) {
  const reset = () => {
    element.style.transition = '';
    element.style.transform = '';
    element.style.transformOrigin = '';
  };

  const toRect = element.getBoundingClientRect();
  if (toRect.width === 0 || toRect.height === 0) return reset;

  const translate = `translate(${fromRect.left - toRect.left}px, ${fromRect.top - toRect.top}px)`;
  const scaleTransform = scale ? ` scale(${fromRect.width / toRect.width}, ${fromRect.height / toRect.height})` : '';

  element.style.transformOrigin = 'top left';
  element.style.transform = translate + scaleTransform;
  // 시작 위치를 브라우저에 먼저 반영시킨 뒤 transform을 지워야 transition이 동작함
  element.getBoundingClientRect();
  element.style.transition = `transform ${duration}ms ease-in-out`;
  element.style.transform = '';

  return reset;
}
