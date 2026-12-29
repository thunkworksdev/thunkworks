import cx from 'clsx';
import * as React from 'react';

export type TextProps = React.ComponentPropsWithoutRef<'p'> & {
  error?: boolean;
};

const TextRender = (props: TextProps, ref: React.ForwardedRef<HTMLParagraphElement>) => {
  const { children, className, error, ...otherProps } = props;
  return (
    <p {...otherProps} ref={ref} className={cx('thwx-text', error && 'thwx-text-error', className)}>
      {children}
    </p>
  );
};

export const Text = React.forwardRef(TextRender);

Text.displayName = '@thunkworks/Text';
