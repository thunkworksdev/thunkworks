import { useState, useEffect } from 'react';

type ScrollPosition = Record<'x' | 'y', number>;

const INITIAL: ScrollPosition = { x: 0, y: 0 };

export function getScrollPosition(): ScrollPosition {
  return typeof window !== 'undefined' ? { x: window.scrollX, y: window.scrollY } : INITIAL;
}

function scrollTo(options: ScrollToOptions): void {
  window.scrollTo(options);
}

export function useScrollPosition() {
  const [state, dispatch] = useState<ScrollPosition>(INITIAL);

  useEffect(() => {
    const update = () => dispatch(getScrollPosition());

    update();
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return [state, scrollTo] as const;
}

export type UseScrollPositionReturn = ReturnType<typeof useScrollPosition>;
