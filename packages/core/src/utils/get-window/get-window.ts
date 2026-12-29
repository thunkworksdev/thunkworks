import type { Thunkworks } from '@thunkworks/types';

export const getWindow: typeof Thunkworks.getWindow = (node) => {
  return node?.ownerDocument?.defaultView || window;
};
