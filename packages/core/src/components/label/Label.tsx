import cx from 'clsx';
import * as React from 'react';

export type LabelProps = React.ComponentPropsWithoutRef<'label'> & {};

const LabelRender = (props: LabelProps, ref: React.ForwardedRef<HTMLLabelElement>) => {
  const { children, className, ...otherProps } = props;
  return (
    <label {...otherProps} ref={ref} className={cx('thwx-text', className)}>
      {children}
    </label>
  );
};

export const Label = React.forwardRef(LabelRender);

Label.displayName = '@thunkworks/Label';

// import React from 'react';

// export type LabelProps = React.ComponentPropsWithoutRef<'label'> & {};

// export type PropsWithoutRef<T> = T extends keyof React.JSX.IntrinsicElements
//   ? React.ComponentPropsWithoutRef<T>
//   : never;

// export type PropsWithRef<T> = T extends keyof React.JSX.IntrinsicElements
//   ? React.ComponentPropsWithRef<T>
//   : never;

// export type FactoryPayload = {
//   ref: any;
//   component: any;
//   components?: Record<string, any> | undefined;
//   props?: Record<string, any> | undefined;
//   cx?: any | undefined;
// };

// export type FactoryComponents<T> = T extends Record<string, any> ? T : Record<string, never>;

// const props: PropsWithoutRef<'button'> = {};

// export const Label = () => {};
