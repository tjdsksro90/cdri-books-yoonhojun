import { useEffect, useRef, type RefObject } from 'react';

export function useClickOutside(ref: RefObject<HTMLElement | null>, onClickOutside: () => void, enabled = true) {
  const onClickOutsideRef = useRef(onClickOutside);

  useEffect(() => {
    onClickOutsideRef.current = onClickOutside;
  }, [onClickOutside]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) onClickOutsideRef.current();
    };
    document.addEventListener('mousedown', handleMouseDown);

    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [ref, enabled]);
}
