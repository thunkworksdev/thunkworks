import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { MdxTitle } from '../mdx-title';
import { MdxLink } from '../mdx-link';
import { MdxText } from '../mdx-text';

type MdxProviderProps = Readonly<{ children: React.ReactNode }>;

// Created once: calling MdxTitle() during render would remount every heading.
const components = {
  h1: MdxTitle(1),
  h2: MdxTitle(2),
  h3: MdxTitle(3),
  h4: MdxTitle(4),
  h5: MdxTitle(5),
  h6: MdxTitle(6),
  a: MdxLink,
  p: MdxText,
};

export function MdxProvider(props: MdxProviderProps) {
  return (
    <MDXProvider components={components}>
      <React.Fragment>{props.children}</React.Fragment>
    </MDXProvider>
  );
}
