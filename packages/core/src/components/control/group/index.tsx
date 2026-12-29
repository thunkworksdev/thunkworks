import React from 'react';
import { ControlProvider } from '../context';

export type ControlGroupProps = {
  children?: React.ReactNode;
};

export const ControlGroup: React.FC<ControlGroupProps> = (props: ControlGroupProps) => {
  const { children } = props;
  return (
    <ControlProvider value={{}}>
      <React.Fragment>{children}</React.Fragment>
    </ControlProvider>
  );
};

ControlGroup.displayName = '@thwx/Control.Group';
