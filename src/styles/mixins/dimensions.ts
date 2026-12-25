import { Sizes, type Dimension } from '../tokens';

export type DimensionProps = {
  width?: Dimension;
  minWidth?: Dimension;
  maxWidth?: Dimension;
  height?: Dimension;
  minHeight?: Dimension;
  maxHeight?: Dimension;
};

export function dimension(value?: Dimension) {
  return typeof value === 'string' ? Sizes[value] : value;
}
