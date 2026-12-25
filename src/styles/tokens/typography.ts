// font-size
export const FontSizes = {
  xxSmall: '0.625rem', // 10px
  xSmall: '0.75rem', // 12px
  small: '0.875rem', // 14px
  normal: '1rem', // 16px
  large: '1.25rem', // 20px
  xLarge: '1.5rem', // 24px
  xxLarge: '1.75rem', // 28px
  xxxLarge: '2rem', // 32px
};

// font-weight
export const FontWeights = {
  thin: 100,
  extraLight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
  black: 900,
};

export type FontSizeToken = keyof typeof FontSizes;
export type FontWeightToken = keyof typeof FontWeights;
