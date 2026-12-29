import { useState, useRef, useEffect } from 'react';
import type { RefObject } from 'react';

type Axis = 'x' | 'y';

type Side = 'top' | 'left' | 'right' | 'bottom';

type Length = 'width' | 'height';

type Coords = { [Key in Axis]: number };

type Placements = { [Key in Side]: number };

type Dimensions = { [Key in Length]: number };

type ObserverRect = Coords & Placements & Dimensions;

const INITIAL_RECT: ObserverRect = {
  bottom: 0,
  height: 0,
  left: 0,
  right: 0,
  top: 0,
  width: 0,
  x: 0,
  y: 0,
};

export function useResizeObserver<T extends HTMLElement = any>(options?: ResizeObserverOptions) {
  const [rect, setRect] = useState<ObserverRect>(INITIAL_RECT);
  // RefObject<T> is accepted by the `ref` prop in both React 18 and 19 typings.
  const ref = useRef<T>(null) as RefObject<T>;
  const box = options?.box;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setRect(entry.contentRect));
    });

    observer.observe(element, { box });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // `ref.current` is listed so the observer follows the ref to a new element after a re-render.
  }, [ref.current, box]);

  return [ref, rect] as const;
}

export type UseResizeObserverReturnType<T extends HTMLElement = any> = ReturnType<
  typeof useResizeObserver<T>
>;
