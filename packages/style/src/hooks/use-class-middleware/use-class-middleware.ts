import type { UseClassMiddlewareProps } from '../../types';

// `prefix` and `prefixer` are accepted but not applied yet.
export const useClassMiddleware = (_options: UseClassMiddlewareProps) => {
  const merge = <K extends string>(
    current: Record<K, string>,
    updates?: Partial<Record<K, string>>
  ): Record<K, string> => {
    if (!updates) return current;

    return (Object.keys(current) as K[]).reduce(
      (prev, key) => ({
        ...prev,
        ...{ [key]: updates?.[key] || current[key] },
      }),
      {} as Record<K, string>
    );
  };

  return { merge };
};
