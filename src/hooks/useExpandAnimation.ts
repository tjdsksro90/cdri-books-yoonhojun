import { useLayoutEffect, useRef } from 'react';
import { playFlip } from '@/utils/playFlip';

const TRANSITION_DURATION = 300;

export function useExpandAnimation(isOpen: boolean) {
  const itemRef = useRef<HTMLLIElement>(null);
  const thumbnailRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const prevHeightRef = useRef<number | null>(null);
  const prevRectsRef = useRef<{ thumbnail?: DOMRect; heading?: DOMRect }>({});

  useLayoutEffect(() => {
    const item = itemRef.current;
    const fromHeight = prevHeightRef.current;
    const fromRects = prevRectsRef.current;
    if (!item || fromHeight === null) return;

    prevHeightRef.current = null;
    prevRectsRef.current = {};
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const toHeight = item.offsetHeight;
    item.style.height = `${fromHeight}px`;

    const resetFlips = [
      { element: thumbnailRef.current, fromRect: fromRects.thumbnail, scale: true },
      { element: headingRef.current, fromRect: fromRects.heading, scale: false },
    ].map(({ element, fromRect, scale }) =>
      element && fromRect ? playFlip(element, fromRect, { duration: TRANSITION_DURATION, scale }) : () => {},
    );

    const heart = thumbnailRef.current?.querySelector<HTMLElement>('button[aria-pressed]');
    if (heart) heart.style.opacity = '0';

    item.getBoundingClientRect();
    item.style.height = `${toHeight}px`;

    const reset = () => {
      item.style.height = '';
      resetFlips.forEach((resetFlip) => resetFlip());
      if (heart && heart.style.opacity === '0') {
        heart.style.opacity = '';
        heart.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
      }
    };
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === item && event.propertyName === 'height') reset();
    };
    const timer = window.setTimeout(reset, TRANSITION_DURATION + 50);
    item.addEventListener('transitionend', handleTransitionEnd);

    return () => {
      window.clearTimeout(timer);
      item.removeEventListener('transitionend', handleTransitionEnd);
      reset();
    };
  }, [isOpen]);

  const captureBeforeToggle = () => {
    prevHeightRef.current = itemRef.current?.offsetHeight ?? null;
    prevRectsRef.current = {
      thumbnail: thumbnailRef.current?.getBoundingClientRect(),
      heading: headingRef.current?.getBoundingClientRect(),
    };
  };

  return { itemRef, thumbnailRef, headingRef, captureBeforeToggle };
}
