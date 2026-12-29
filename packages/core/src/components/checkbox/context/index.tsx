import React from 'react';

export type CheckboxContextValue = {
  orientation: 'horizontal' | 'vertical';
};

export const CheckboxContext = React.createContext({} as CheckboxContextValue);

export const CheckboxProvider = CheckboxContext.Provider;
