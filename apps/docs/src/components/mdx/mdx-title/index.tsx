import cx from 'clsx';
import * as React from 'react';

type MdxTitleLevel = 1 | 2 | 3 | 4 | 5 | 6;
type MdxTitleOrder = `h${MdxTitleLevel}`;
type MdxTitleProps = React.ComponentPropsWithoutRef<'h2'>;
type MdxTitleComponent = (level: MdxTitleLevel) => React.FC<MdxTitleProps>;

const createTitleElementAs = (level: MdxTitleLevel): MdxTitleOrder => {
  return ['h', level].join('') as MdxTitleOrder;
};

export const MdxTitle: MdxTitleComponent = (level) => {
  return ({ className, ...otherProps }) => {
    const Component = createTitleElementAs(level);
    return <Component {...otherProps} className={cx(`thwx-mdx-title`, className)} />;
  };
};
