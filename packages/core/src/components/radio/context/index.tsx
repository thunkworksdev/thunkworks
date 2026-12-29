import * as React from 'react';

export type RadioContextValue = {};

export const RadioContext = React.createContext({} as RadioContextValue);

export const RadioProvider = RadioContext.Provider;
