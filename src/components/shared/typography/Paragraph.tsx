import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type ParagraphProps = ComponentProps<'p'> & TextStyleProps;

export default function Paragraph({ margin = '0', ...rest }: ParagraphProps) {
  const { css, props } = splitTextProps({ margin, ...rest });
  return (
    <p css={{ lineHeight: 1.5, whiteSpace: 'pre-wrap', ...css }} {...props} />
  );
}
