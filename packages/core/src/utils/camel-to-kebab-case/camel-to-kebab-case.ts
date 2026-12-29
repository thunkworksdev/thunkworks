import type { Thunkworks } from '@thunkworks/types';

export const camelToKebabCase: typeof Thunkworks.camelToKebabCase = (str) => {
  return str.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
};
