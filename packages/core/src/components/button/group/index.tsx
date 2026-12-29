import cx from 'clsx';
import * as React from 'react';
import { Group } from '../../group';
import { ButtonProvider } from '../context';

export type ButtonGroupProps = React.ComponentPropsWithoutRef<'div'> & {
  orientation?: 'vertical' | 'horizontal';
};

const ButtonGroupRender = (props: ButtonGroupProps, ref: React.ForwardedRef<HTMLDivElement>) => {
  const { children, className, orientation = 'vertical', ...otherProps } = props;
  return (
    <Group {...otherProps} ref={ref} className={cx('thwx-buttongroup', className)}>
      <ButtonProvider value={{ orientation }}>{children}</ButtonProvider>
    </Group>
  );
};

export const ButtonGroup = React.forwardRef(ButtonGroupRender);

ButtonGroup.displayName = '@thunkworks/Button.Group';
