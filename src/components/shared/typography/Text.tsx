import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type TextProps = ComponentProps<'span'> & TextStyleProps;

export default function Text(input: TextProps) {
  const { css, props } = splitTextProps(input);
  return <span css={css} {...props} />;
}
