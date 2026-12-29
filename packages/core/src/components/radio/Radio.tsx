import cx from 'clsx';
import * as React from 'react';
import { Field, FieldProps } from '../field';

export type RadioProps = React.ComponentPropsWithoutRef<'input'> & {
  label: string;
  error?: string;
  rootRef?: React.Ref<HTMLDivElement>;
  rootProps?: Partial<FieldProps>;
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>((props, ref) => {
  const { id, label, error, className, rootProps, rootRef, ...otherProps } = props;
  const fallbackId = React.useId();
  const controlId = id ?? fallbackId;
  return (
    <Field
      {...rootProps}
      className={cx('thwx-radio', rootProps?.className)}
      error={!!error}
      message={error}
      controlId={controlId}
      label={label}
      ref={rootRef}
    >
      <input
        {...otherProps}
        id={controlId}
        className={cx('thwx-radio-input', className)}
        type="radio"
        ref={ref}
      />
    </Field>
  );
});

Radio.displayName = '@thunkworks/Radio';
