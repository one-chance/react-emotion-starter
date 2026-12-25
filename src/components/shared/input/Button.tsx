import type { ComponentProps } from 'react';

import { splitTextProps, type TextStyleProps } from '@styles/index';

type ButtonProps = ComponentProps<'button'> & TextStyleProps;

export default function Button({
  margin = '0',
  padding = '0',
  ...rest
}: ButtonProps) {
  const { css, props } = splitTextProps({ margin, padding, ...rest });
  return (
    <button
      css={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        ...css,
        ':focus-visible': {
          outline: '2px solid currentColor',
          outlineOffset: 2,
        },
        ':not(:disabled)': { cursor: 'pointer' },
        ':disabled': { pointerEvents: 'none', filter: 'opacity(50%)' },
      }}
      {...props}
    />
  );
}
