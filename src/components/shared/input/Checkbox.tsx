import type { ComponentProps } from 'react';

import { Icon, Input, Text } from '@components/shared';
import type { ColorToken, FontSizeToken } from '@styles/index';

type CheckboxProps = ComponentProps<typeof Input> & {
  label?: string;
  labelSize?: FontSizeToken;
  labelColor?: ColorToken;
  iconSize?: number;
  iconColor?: ColorToken;
};

export default function Checkbox({
  label,
  labelSize,
  labelColor,
  iconSize = 18,
  iconColor = 'black',
  ...props
}: CheckboxProps) {
  const icon = {
    border: 'gray',
    color: iconColor,
    radius: 4,
    size: iconSize,
  } as const;
  return (
    <label
      css={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        'input:focus-visible + span': { outline: '2px solid currentColor' },
        'input:checked + span > :first-of-type, input:not(:checked) + span > :last-of-type':
          { display: 'none' },
      }}
    >
      <Input
        {...props}
        type="checkbox"
        css={{
          position: 'absolute',
          width: 1,
          height: 1,
          minHeight: 0,
          padding: 0,
          margin: 0,
          clipPath: 'inset(50%)',
        }}
      />
      <span aria-hidden="true" css={{ display: 'inline-flex' }}>
        <Icon {...icon} name="checkbox" />
        <Icon {...icon} name="checked" />
      </span>
      {label && (
        <Text color={labelColor} size={labelSize}>
          {label}
        </Text>
      )}
    </label>
  );
}
