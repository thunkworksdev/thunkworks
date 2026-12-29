import cx from 'clsx';
import * as React from 'react';

export type ButtonProps = React.ComponentPropsWithoutRef<'button'>;

const ButtonRender = (props: ButtonProps, ref: React.ForwardedRef<HTMLButtonElement>) => {
  const { children, className, type = 'button', ...otherProps } = props;
  return (
    <button {...otherProps} ref={ref} type={type} className={cx('thwx-button', className)}>
      {children}
    </button>
  );
};

export const Button = React.forwardRef(ButtonRender);

Button.displayName = '@thunkworks/Button';
