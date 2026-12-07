import { useCallback, useContext, useSyncExternalStore } from 'react';
import { ReactReduxContext } from 'react-redux';

import { type AppTheme, getTheme, type ThemeMode } from './theme';

interface MaybeThemeState {
  theme?: { mode?: ThemeMode };
}

// Reads the active light/dark theme from Redux, safely falling back to light mode
// in isolated component tests that render without a Provider or theme slice.
export function useTheme(): AppTheme {
  const reduxContext = useContext(ReactReduxContext);
  const store = reduxContext?.store;

  const subscribe = useCallback(
    (onStoreChange: () => void) => (store ? store.subscribe(onStoreChange) : () => undefined),
    [store],
  );

  const getSnapshot = useCallback((): ThemeMode => {
    const state = store?.getState() as MaybeThemeState | undefined;
    return state?.theme?.mode === 'dark' ? 'dark' : 'light';
  }, [store]);

  const mode = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return getTheme(mode);
}
