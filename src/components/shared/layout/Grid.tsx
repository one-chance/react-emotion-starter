import type { ComponentProps } from 'react';

import { splitBoxProps, type BoxStyleProps } from '@styles/index';

type GridProps = ComponentProps<'div'> &
  BoxStyleProps & {
    rows?: string;
    columns?: string;
    auto?: 'row' | 'column' | 'dense';
    gap?: string | number;
    flex?: boolean;
  };

export default function Grid({
  rows,
  columns,
  auto,
  gap,
  flex,
  ...rest
}: GridProps) {
  const { css, props } = splitBoxProps(rest);
  return (
    <div
      css={{
        ...css,
        display: 'grid',
        gridTemplateRows: rows,
        gridTemplateColumns: columns,
        gridAutoFlow: auto,
        gap,
        ...(flex && { flex: 1 }),
      }}
      {...props}
    />
  );
}
