import type { CSSObject } from '@emotion/react';

import {
  Colors,
  FontSizes,
  FontWeights,
  type ColorToken,
  type FontSizeToken,
  type FontWeightToken,
} from '../tokens';
import { splitBoxProps, type BoxStyleProps } from './box';

export type TextStyleProps = BoxStyleProps & {
  font?: string;
  size?: FontSizeToken;
  weight?: FontWeightToken;
  color?: ColorToken;
  center?: boolean;
  flex?: boolean;
};

export function splitTextProps<T extends TextStyleProps>(input: T) {
  const {
    css: box,
    props: {
      font,
      size = 'normal',
      weight = 'normal',
      color = 'text-color',
      center,
      flex,
      ...props
    },
  } = splitBoxProps(input);
  const css: CSSObject = {
    ...box,
    fontFamily: font ?? 'inherit',
    fontSize: FontSizes[size],
    fontWeight: FontWeights[weight],
    color: Colors[color],
    ...(center && { textAlign: 'center' }),
    ...(flex && { flex: 1 }),
  };
  return { css, props };
}
