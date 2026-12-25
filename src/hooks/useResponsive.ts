import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';

import { BreakPoints } from '@styles/index';

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize();
    window.addEventListener(`resize`, handleResize);

    return () => {
      window.removeEventListener(`resize`, handleResize);
    };
  }, []);

  return windowSize;
};

export function useResponsive(breakpoint: number) {
  const { subscribe, getSnapshot } = useMemo(() => {
    const query = window.matchMedia(`(max-width: ${breakpoint}px)`);
    return {
      subscribe: (notify: () => void) => {
        query.addEventListener('change', notify);
        return () => query.removeEventListener('change', notify);
      },
      getSnapshot: () => query.matches,
    };
  }, [breakpoint]);
  return useSyncExternalStore(subscribe, getSnapshot);
}

export const useMediaQuery = () => ({
  isMobile: useResponsive(BreakPoints.mobile),
  isTablet: useResponsive(BreakPoints.tablet),
});

export const useMediaQury = useMediaQuery;
