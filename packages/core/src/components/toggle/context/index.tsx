import * as React from 'react';

export type ToggleContextValue = {
  orientation?: 'vertical' | 'horizontal';
};

export const ToggleContext = React.createContext({} as ToggleContextValue);

export const ToggleProvider = ToggleContext.Provider;

export function useToggleContext() {
  return React.useContext(ToggleContext);
}
