const palette = {
  primary: '#775da6',
  secondary: '#196a73',
  black: '#000000',
  white: '#ffffff',
  gray: 'gray',
  green: 'green',
  red: 'red',
  dim: '#0000004d',
  'black-900': '#191919',
  'black-800': '#202020',
  'black-700': '#484848',
  'black-600': '#666666',
  'black-500': '#808080',
  'black-400': '#999999',
  'black-300': '#b2b2b2',
  'black-200': '#cccccc',
  'black-100': '#e6e6e6',
};

type PaletteKey = keyof typeof palette;
const names = Object.keys(palette) as PaletteKey[];

export const colorVariables = names
  .map(name => `--color-${name}: ${palette[name]};`)
  .join('\n');

const references = Object.fromEntries(
  names.map(name => [name, `var(--color-${name})`]),
) as Record<PaletteKey, string>;

export const Colors = {
  ...references,
  background: 'var(--background-color)',
  'text-color': 'var(--text-color)',
  'icon-color': 'var(--icon-color)',
};

export type ColorToken = keyof typeof Colors;
