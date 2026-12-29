import React from 'react';

export type ButtonContextValue = {
  orientation: 'vertical' | 'horizontal';
};

export const ButtonContext = React.createContext({} as ButtonContextValue);

export const ButtonProvider = ButtonContext.Provider;
