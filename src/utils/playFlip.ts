interface PlayFlipOptions {
  duration: number;
  scale?: boolean;
}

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
  element.getBoundingClientRect();
  element.style.transition = `transform ${duration}ms ease-in-out`;
  element.style.transform = '';

  return reset;
}
