import cx from 'clsx';
import * as React from 'react';
import { Field, FieldProps } from '../field';

export type CheckboxProps = React.ComponentPropsWithoutRef<'input'> & {
  label: string;
  error?: string;
  rootRef?: React.Ref<HTMLDivElement>;
  rootProps?: Partial<FieldProps>;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>((props, ref) => {
  const { id, label, error, className, rootProps, rootRef, ...otherProps } = props;
  const fallbackId = React.useId();
  const controlId = id ?? fallbackId;
  return (
    <Field
      {...rootProps}
      className={cx('thwx-checkbox', rootProps?.className)}
      error={!!error}
      message={error}
      controlId={controlId}
      label={label}
      ref={rootRef}
    >
      <input
        {...otherProps}
        id={controlId}
        className={cx('thwx-checkbox-input', className)}
        type="checkbox"
        ref={ref}
      />
    </Field>
  );
});

Checkbox.displayName = '@thunkworks/Checkbox';
