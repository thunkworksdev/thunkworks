import type * as React from 'react';

export type ClassPrefixerOptions = { prefix?: string; separator?: string };

export type ClassPrefixer = (value: string, options?: ClassPrefixerOptions) => string;

export type UseClassMiddlewareProps = {
  prefixer?: ClassPrefixer;
  prefix?: string;
};

export type UseClassNamesProps<K extends string> = {
  classNames?: Partial<Record<K, string>>;
  defaultProps: { classNames: Record<K, string> };
};

export type UseClassNamesReturn<K extends string> = {
  css: Record<K, string>;
};

export type StyleMediaQuery = {
  query: string;
  styles: React.CSSProperties;
};

export type StyleInput = {
  selector: string;
  styles?: React.CSSProperties;
  media?: StyleMediaQuery[];
  container?: StyleMediaQuery[];
};
