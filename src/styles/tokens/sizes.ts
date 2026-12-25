// width, minWidth, maxWidth, height, minHeight, maxHeight
export const Sizes = {
  max: 'max-content',
  min: 'min-content',
  fit: 'fit-content',
  full: '100%',
  auto: 'auto',
  0: '0',
  's-90': '90%',
  's-80': '80%',
  's-70': '70%',
  's-60': '60%',
  's-50': '50%',
  's-40': '40%',
  's-30': '30%',
  's-20': '20%',
  's-10': '10%',
};

export const BreakPoints = {
  mobile: 460,
  tablet: 1024,
  desktop: 1280,
};

export type SizeToken = Extract<keyof typeof Sizes, string>;
export type Dimension = SizeToken | number;
