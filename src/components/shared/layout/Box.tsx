import type { ComponentPropsWithoutRef } from 'react';

import { splitBoxProps, type BoxStyleProps } from '@styles/index';

type LayoutElement =
  | 'div'
  | 'header'
  | 'main'
  | 'footer'
  | 'aside'
  | 'nav'
  | 'section'
  | 'article';

export type BoxProps<T extends LayoutElement> = BoxStyleProps &
  ComponentPropsWithoutRef<T> & { as?: T };

export default function Box({
  as: Element = 'div',
  ...rest
}: BoxProps<LayoutElement>) {
  const { css, props } = splitBoxProps(rest);
  return <Element css={{ display: 'block', ...css }} {...props} />;
}
