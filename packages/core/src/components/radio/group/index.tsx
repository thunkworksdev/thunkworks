import cx from 'clsx';
import * as React from 'react';
import { Group } from '../../group';

export type RadioGroupProps = React.ComponentPropsWithoutRef<'div'> & {
  children?: React.ReactNode;
};

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>((props, ref) => {
  const { children, className, ...otherProps } = props;
  return (
    <Group {...otherProps} ref={ref} className={cx('thwx-radiogroup', className)}>
      {children}
    </Group>
  );
});

RadioGroup.displayName = '@thunkworks/Radio.Group';
