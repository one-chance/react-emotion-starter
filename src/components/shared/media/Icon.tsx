import * as Icons from '@assets/index';
import { Colors, type ColorToken } from '@styles/index';

export type IconProps = {
  name: keyof typeof Icons;
  size: number;
  color: ColorToken;
  border?: ColorToken;
  radius?: number;
};

export default function Icon({ name, size, color, border, radius }: IconProps) {
  return (
    <span
      aria-hidden="true"
      css={{
        display: 'inline-block',
        width: size,
        height: size,
        color: Colors[color],
        border: border && `1px solid ${Colors[border]}`,
        borderRadius: radius,
        '& svg': { width: '100%', height: '100%' },
      }}
    >
      {Icons[name]}
    </span>
  );
}
