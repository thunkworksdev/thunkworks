import * as React from 'react';
import { useLayoutEffect } from '../use-layout-effect';

export function useEffectEvent<T extends (...args: any[]) => any>(fn?: T): T {
  const ref = React.useRef<T | undefined>(undefined);

  useLayoutEffect(() => {
    ref.current = fn;
  }, [fn]);

  return React.useCallback((...args: any[]) => ref.current?.(...args), []) as T;
}
