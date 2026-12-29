import Link from 'next/link';

export const MdxLink: React.FC<React.ComponentPropsWithoutRef<'a'>> = (props) => {
  const { href = '/', children, ...forwardedProps } = props;
  return (
    <Link href={href} {...forwardedProps}>
      {children}
    </Link>
  );
};

MdxLink.displayName = '@thunkworks.Mdx.Link';
