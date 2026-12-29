import cx from 'clsx';
import * as React from 'react';
import { Group } from '../../group';

export type ToggleGroupProps = React.ComponentPropsWithoutRef<'div'> & {
  children?: React.ReactNode;
};

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>((props, ref) => {
  const { children, className, ...otherProps } = props;
  return (
    <Group {...otherProps} ref={ref} className={cx('thwx-togglegroup', className)}>
      {children}
    </Group>
  );
});

ToggleGroup.displayName = '@thunkworks/Toggle.Group';
