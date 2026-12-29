import cx from 'clsx';
import * as React from 'react';

export type GroupProps = React.ComponentPropsWithoutRef<'div'> & {
  children?: React.ReactNode;
};

export const Group = React.forwardRef<HTMLDivElement, GroupProps>((props, ref) => {
  const { className, children, ...otherProps } = props;
  return (
    <div {...otherProps} className={cx('thwx-group', className)} ref={ref}>
      {children}
    </div>
  );
});

Group.displayName = '@thwx/Group';
