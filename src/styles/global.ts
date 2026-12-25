import { css } from '@emotion/react';

import { colorVariables, Colors } from './tokens';

export const globalStyle = css`
  * {
    box-sizing: border-box;
    font-family:
      'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont,
      system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo',
      'Noto Sans KR', 'Malgun Gothic', 'Apple Color Emoji', 'Segoe UI Emoji',
      'Segoe UI Symbol', sans-serif;
  }

  :root {
    ${colorVariables}
  }

  body {
    margin: 0;
    padding: 0;
  }

  #root {
    width: 100%;
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  html[color-theme='light'] {
    color-scheme: light;
    background-color: ${Colors.background};

    --background-color: ${Colors.white};
    --text-color: ${Colors.black};
    --icon-color: ${Colors.black};
  }

  html[color-theme='dark'] {
    color-scheme: dark;
    background-color: ${Colors.background};

    --background-color: ${Colors['black-800']};
    --text-color: ${Colors.white};
    --icon-color: ${Colors.white};
  }
`;
