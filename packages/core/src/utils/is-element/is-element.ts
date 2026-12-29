import type { Thunkworks } from '@thunkworks/types';
import { getWindow } from '../get-window/get-window';

export const isElement: typeof Thunkworks.isElement = (value) => {
  return value instanceof Element || value instanceof getWindow(value).Element;
};
