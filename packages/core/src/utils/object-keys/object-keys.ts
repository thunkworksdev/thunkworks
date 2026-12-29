// export const keys = <T extends Record<string, any>(o: T): (keyof T)[] => {
// };

export function keys<T extends Record<string, any>>(o: T): (keyof T)[] {
  return Object.keys(o) as (keyof T)[];
}
