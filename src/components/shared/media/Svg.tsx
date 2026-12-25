import type { CSSObject } from '@emotion/react';
import type { ComponentProps } from 'react';

type SvgProps = ComponentProps<'svg'> & {
  width?: number;
  height?: number;
  fill?: string;
  margin?: string;
  padding?: string;
};

export default function Svg({
  width,
  height,
  fill,
  margin,
  padding,
  ...props
}: SvgProps) {
  const minWidth = width && width > 24 ? width : 24;
  const minHeight = height && height > 24 ? height : 24;

  const viewBox = `0 0 ${minWidth} ${minHeight}`;

  const css: CSSObject = {
    ...(margin && { margin }),
    ...(padding && { padding }),
  };

  return (
    <svg
      css={css}
      viewBox={viewBox}
      focusable={false}
      pointerEvents="none"
      width={width}
      height={height}
      fill={fill ?? 'currentColor'}
      {...props}
    />
  );
}
