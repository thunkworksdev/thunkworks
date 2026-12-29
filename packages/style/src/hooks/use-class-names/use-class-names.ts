import type { UseClassNamesProps, UseClassNamesReturn } from '../../types';
import { useClassMiddleware } from '../use-class-middleware';

export const useClassNames = <K extends string>(
  props: UseClassNamesProps<K>
): UseClassNamesReturn<K> => {
  const { defaultProps, classNames } = props;

  const middleware = useClassMiddleware({});

  const css = middleware.merge(defaultProps.classNames, classNames);

  return { css };
};
