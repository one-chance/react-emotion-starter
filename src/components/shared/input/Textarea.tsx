import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type TextareaProps = ComponentProps<'textarea'> & TextStyleProps;

export default function Textarea(input: TextareaProps) {
  const { css, props } = splitTextProps(input);
  return <textarea css={css} {...props} />;
}
