import { Global } from '@emotion/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useLayoutEffect } from 'react';

import { useTheme } from '@hooks/index';
import { HeaderRouter, MainRouter } from '@routes/index';
import { globalStyle } from '@styles/index';

const queryClient = new QueryClient();

function App() {
  const { theme } = useTheme();
  useLayoutEffect(() => {
    document.documentElement.setAttribute('color-theme', theme);
  }, [theme]);

  return (
    <QueryClientProvider client={queryClient}>
      <Global styles={globalStyle} />

      <HeaderRouter />
      <MainRouter />
    </QueryClientProvider>
  );
}

export default App;
