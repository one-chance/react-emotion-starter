import { Link, type LinkProps } from 'react-router';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type NavLinkProps = LinkProps & TextStyleProps & { underline?: boolean };

export default function NavLink({ underline, ...rest }: NavLinkProps) {
  const { css, props } = splitTextProps(rest);
  return (
    <Link
      css={{ ...css, textDecoration: underline ? 'underline' : 'none' }}
      {...props}
    />
  );
}
