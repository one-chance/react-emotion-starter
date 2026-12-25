import type { ComponentProps } from 'react';

import {
  Colors,
  splitBoxProps,
  type BoxStyleProps,
  type ColorToken,
} from '@styles/index';

type InputProps = Omit<ComponentProps<'input'>, keyof BoxStyleProps | 'color'> &
  BoxStyleProps & { color?: ColorToken };

export default function Input({
  width = 'full',
  minHeight = 40,
  padding = width === 0 ? '0' : '0 8px',
  radius = 0,
  color = 'text-color',
  ...rest
}: InputProps) {
  const { css, props } = splitBoxProps({
    width,
    minHeight,
    padding,
    radius,
    ...rest,
  });
  return (
    <input
      css={{
        border: 'none',
        ...css,
        color: Colors[color],
        ':focus-visible': {
          outline: '2px solid currentColor',
          outlineOffset: 2,
        },
      }}
      {...props}
    />
  );
}
