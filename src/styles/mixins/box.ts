import type { CSSObject } from '@emotion/react';

import { Colors, type ColorToken } from '../tokens';
import { dimension, type DimensionProps } from './dimensions';

export type BoxStyleProps = DimensionProps & {
  background?: ColorToken;
  border?: ColorToken;
  radius?: number;
  margin?: string;
  padding?: string;
};

export function splitBoxProps<T extends BoxStyleProps>({
  width,
  minWidth,
  maxWidth,
  height,
  minHeight,
  maxHeight,
  background,
  border,
  radius,
  margin,
  padding,
  ...props
}: T) {
  const css: CSSObject = {
    width: dimension(width),
    minWidth: dimension(minWidth),
    maxWidth: dimension(maxWidth),
    height: dimension(height),
    minHeight: dimension(minHeight),
    maxHeight: dimension(maxHeight),
    backgroundColor: background ? Colors[background] : 'transparent',
    ...(border && { border: `1px solid ${Colors[border]}` }),
    borderRadius: radius,
    margin,
    padding,
  };
  return { css, props };
}
