export const MdxAnchor: React.FC<React.ComponentPropsWithoutRef<'a'>> = (props) => {
  const { href, target = '_blank', rel = 'noopener', children, ...otherProps } = props;
  return (
    <a {...otherProps} href={href} target={target} rel={rel}>
      {children}
    </a>
  );
};

MdxAnchor.displayName = '@thunkworks.Mdx.Anchor';
