import cx from 'clsx';
import * as React from 'react';
import { Text } from '../text';
import { Label } from '../label';

export type FieldProps = React.ComponentPropsWithoutRef<'div'> & {
  label: string;
  /** id of the control inside the field, used to associate the label with it. */
  controlId?: string;
  error?: boolean;
  message?: string;
  children?: React.ReactNode;
};

export type FieldRenderFunction = React.ForwardRefRenderFunction<HTMLDivElement, FieldProps>;

export const FieldRender = (props: FieldProps, ref: React.ForwardedRef<HTMLDivElement>) => {
  const { error, label, controlId, children, className, message, ...otherProps } = props;
  return (
    <div {...otherProps} ref={ref} className={cx('thwx-field', className)}>
      <div className="thwx-field-box">{children}</div>
      <Label className="thwx-field-label" htmlFor={controlId}>
        {label}
      </Label>
      <div className="thwx-field-content">{message && <Text error={!!error}>{message}</Text>}</div>
    </div>
  );
};

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(FieldRender);

Field.displayName = '@thunkworks/Field';
