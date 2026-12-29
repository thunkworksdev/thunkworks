import clsx from 'clsx';
import * as React from 'react';
import type { Thunkworks } from '@thunkworks/types';
import { createPolymorphicFactory } from '../../factory';

export type TitleProps = {};

export type TitleFactory = Thunkworks.Factory<{
  ref: HTMLHeadingElement;
  name: 'title';
  props: TitleProps;
  component: 'h1';
  classNames: 'root';
}>;

type UseCxModifier = {
  size?: string;
  radius?: (Thunkworks.Size | 'rounded') | Thunkworks.Size;
};

type UseClassNameOptions = {
  name: string;
  prefix?: string;
  modifiers?: {
    size?: string;
    radius?: string;
    variant?: string;
  };
};

// function useClassNames<T extends Record<string, any>, K extends keyof T = keyof T>(
//   cx: T,
//   options: UseClassNameOptions
// ) {
//   const getName = () => options.name || 'root';
//   // const getMod = (key: K, mod: ) => typeof key === 'string' ? '' : '';

//   // const create = React.useCallback(
//   //   (key: keyof T, className?: string, mods?: UseClassNameOptions['modifiers']) => {
//   //     const b = `thwx-${name}`;
//   //     const e = `thwx-${name}-${key.toString()}`;

//   //     if (mods && key === 'root') {
//   //       const m = keys(mods).map((k) => {
//   //         const mod = mods[k] ? `--${mods[k]}` : '';
//   //         return `thwx-${name}-${key.toString()}${mod}`;
//   //       });
//   //       return clsx(b, e, m, className);
//   //     }
//   //     return clsx(b, e, className);
//   //   },
//   //   [name, modifiers]
//   // );

//   // const props = React.useCallback(
//   //   (key: keyof T, className?: string, mods?: UseClassNameOptions['modifiers']) => ({
//   //     className: create(key, className, mods),
//   //   }),
//   //   [name, modifiers]
//   // );

//   // return {
//   //   create,
//   //   props,
//   // };
// }

type ClassOptions = {
  className?: string;
  prefix?: string;
};

const css = {
  root: 'button-root',
};

const DEFAULT_PREFIX = 'thwx';

// export function useClassNames<T extends Record<string, any>>(config: T, options: ClassOptions) {
//   const create = <P extends Record<string, any>>(key: keyof T, props: P) => {
//     let prefix = options.prefix || DEFAULT_PREFIX;

//     // const modKeys = Object.keys(props) as (keyof P)[];
//     // const mods = modKeys.map((modKey) => {
//     //   return
//     // })

//     // const mods = () => {
//     //   return (Object.keys(props) as (keyof P)[]).map((k) => {
//     //     if (props && props[k])
//     //   })
//     // }

//     const parse = () => {
//       if ('className' in props) {
//         const suffix = props.className;
//         return [prefix, config[key], suffix]
//       }
//     }
//     return [prefix, config[key], Object.keys(props).map(() => )].join('-');
//   };

//   const props = (key: keyof T) => {
//     return {
//       className:
//     }
//   }
// }

// const css = {
//   root: 'thwx-title-root',
// } as const;

// function useClassNames<T extends Record<string, any>, P extends Record<string, any>>(
//   cx: T,
//   options: { name: string; prefix?: string; modifiers?: P }
// ) {
//   let classList: string[] = [];
//   let classKeys = Object.keys(cx) as (keyof T)[];

//   const prefixer = (value: string) => [options.prefix || 'thwx', value].join('-');

//   const baseClass = (key: keyof T): string => prefixer(cx[key]);

//   const props = (key: keyof T, options?: ClassOptions) => ({
//     className: [baseClass(key), keys(options.modifiers).map((x) => ), className];
//   })

//   items.forEach(() => {});

//   const middleware = {
//     block: () => [options.prefix, options.name].join('-'),
//     element: (key: K) => [].join('-'),
//   };

//   const get = (key: K) => {
//     return;
//   };
// }

export const Title = createPolymorphicFactory<TitleFactory>((props, ref) => {
  const { variant, cx, children, className, as: Component = 'h1', ...otherProps } = props;

  return (
    <Component {...otherProps} className={clsx('thwx-title', className)} ref={ref}>
      <React.Fragment>{children}</React.Fragment>
    </Component>
  );
});

Title.displayName = '@thunkworks/Title';
