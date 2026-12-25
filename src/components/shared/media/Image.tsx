import type { CSSObject } from '@emotion/react';
import type { ComponentProps } from 'react';

type ImageProps = ComponentProps<'img'> & {
  ratio?: string;
  margin?: string;
  padding?: string;
};

export default function Image({
  alt = '',
  ratio,
  margin,
  padding,
  ...props
}: ImageProps) {
  const css: CSSObject = {
    ...(ratio && { aspectRatio: ratio }),
    ...(margin && { margin }),
    ...(padding && { padding }),
  };

  return <img alt={alt} css={css} {...props} />;
}
