import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type HeadingProps = ComponentProps<'h1'> &
  TextStyleProps & { as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' };

export default function Heading({
  as: Element,
  color = 'black',
  ...rest
}: HeadingProps) {
  const { css, props } = splitTextProps({ color, ...rest });
  return <Element css={css} {...props} />;
}
