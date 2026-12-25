import type { ComponentProps } from 'react';

import { splitBoxProps, type BoxStyleProps } from '@styles/index';

interface FlexboxProps {
  justifyContent?: keyof typeof JustifyContent;
  alignItems?: keyof typeof AlignItems;
  alignContents?: keyof typeof AlignContents;
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse'; // flex-direction
  wrap?: boolean; // flex-wrap
  flex?: boolean; // flex: 1
  gap?: number;
}

type FlexProps = ComponentProps<'div'> &
  FlexboxProps &
  BoxStyleProps & {
    fixed?: boolean;
    noScrollbar?: boolean;
    zIndex?: number;
    pointer?: boolean;
  };

const JustifyContent = {
  start: `flex-start`,
  end: `flex-end`,
  center: `center`,
  between: `space-between`,
  around: `space-around`,
  evenly: `space-evenly`,
} as const;

const AlignItems = {
  start: `flex-start`,
  end: `flex-end`,
  center: `center`,
  stretch: `stretch`,
} as const;

const AlignContents = {
  start: `flex-start`,
  end: `flex-end`,
  center: `center`,
  stretch: `stretch`,
  between: `space-between`,
  around: `space-around`,
} as const;

export default function Flex({
  ref,
  direction,
  justifyContent,
  alignItems,
  alignContents,
  wrap,
  flex,
  gap,
  fixed,
  zIndex,
  noScrollbar,
  pointer,
  ...rest
}: FlexProps) {
  const { css, props } = splitBoxProps(rest);
  return (
    <div
      ref={ref}
      css={{
        ...css,
        display: 'flex',
        flexDirection: direction ?? 'row',
        gap: gap ?? 0,
        justifyContent: justifyContent && JustifyContent[justifyContent],
        alignItems: alignItems && AlignItems[alignItems],
        alignContent: alignContents && AlignContents[alignContents],
        ...(wrap && { flexWrap: 'wrap' }),
        ...(flex && { flex: 1 }),
        ...(fixed && {
          position: 'fixed',
          top: 0,
          left: 0,
          width: css.width ?? '100%',
          height: css.height ?? '100%',
        }),
        ...(noScrollbar && {
          overflowY: 'auto',
          scrollbarWidth: 'none',
          '::-webkit-scrollbar': { display: 'none' },
        }),
        zIndex,
        ...(pointer && { cursor: 'pointer' }),
      }}
      {...props}
    />
  );
}
