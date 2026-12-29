import type { Thunkworks } from '@thunkworks/types';

export const isEmptyObject: typeof Thunkworks.isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};
