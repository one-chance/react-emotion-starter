import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type LabelProps = ComponentProps<'label'> & TextStyleProps;

export default function Label({
  htmlFor,
  children,
  color = 'black',
  ...rest
}: LabelProps) {
  const { css, props } = splitTextProps({ color, ...rest });
  return (
    <label htmlFor={htmlFor} css={css} {...props}>
      {children}
    </label>
  );
}
