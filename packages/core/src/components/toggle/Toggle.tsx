import cx from 'clsx';
import * as React from 'react';
import { Field } from '../field';

export type ToggleProps = React.ComponentPropsWithoutRef<'input'> & {
  label: string;
  error?: boolean;
  message?: string;
  rootRef?: React.Ref<HTMLDivElement>;
  rootProps?: React.ComponentPropsWithoutRef<'div'>;
};

const ToggleRender = (props: ToggleProps, ref: React.ForwardedRef<HTMLInputElement>) => {
  const { id, label, error, message, className, rootProps, rootRef, ...otherProps } = props;
  const fallbackId = React.useId();
  const controlId = id ?? fallbackId;
  return (
    <Field
      {...rootProps}
      className={cx('thwx-toggle', rootProps?.className)}
      error={error}
      message={message}
      controlId={controlId}
      label={label}
      ref={rootRef}
    >
      <input
        {...otherProps}
        id={controlId}
        ref={ref}
        type="checkbox"
        className={cx('thwx-toggle-input', className)}
      />
    </Field>
  );
};

export const Toggle = React.forwardRef(ToggleRender);

Toggle.displayName = '@thunkworks/Toggle';
