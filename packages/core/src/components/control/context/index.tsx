import React from 'react';

export type ControlContextValue = {};

export const ControlContext = React.createContext({} as ControlContextValue);

export const ControlProvider = ControlContext.Provider;
