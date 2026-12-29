import { Fragment, isValidElement } from 'react';
import type { ReactElement } from 'react';

export const isReactElement = (value: unknown): value is ReactElement => {
  return isValidElement(value) && value.type !== Fragment;
};
