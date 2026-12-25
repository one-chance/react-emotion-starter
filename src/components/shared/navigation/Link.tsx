import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type LinkProps = ComponentProps<'a'> & TextStyleProps & { underline?: boolean };

export default function Link({
  children,
  underline,
  color = 'black',
  ...rest
}: LinkProps) {
  const { css, props } = splitTextProps({ color, ...rest });
  return (
    <a
      css={{ ...css, textDecoration: underline ? 'underline' : 'none' }}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}
