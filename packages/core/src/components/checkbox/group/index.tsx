import cx from 'clsx';
import * as React from 'react';
import { Group } from '../../group';
import { CheckboxProvider } from '../context';

export type CheckboxGroupProps = React.ComponentPropsWithoutRef<'div'> & {
  orientation?: 'horizontal' | 'vertical';
};

const CheckboxGroupRender = (
  props: CheckboxGroupProps,
  ref: React.ForwardedRef<HTMLDivElement>
) => {
  const { children, className, orientation = 'vertical', ...otherProps } = props;
  return (
    <Group {...otherProps} ref={ref} className={cx('thwx-checkboxgroup', className)}>
      <CheckboxProvider value={{ orientation }}>{children}</CheckboxProvider>
    </Group>
  );
};

export const CheckboxGroup = React.forwardRef(CheckboxGroupRender);

CheckboxGroup.displayName = '@thunkworks/Checkbox.Group';
