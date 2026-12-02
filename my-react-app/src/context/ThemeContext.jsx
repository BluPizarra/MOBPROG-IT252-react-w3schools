import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'personal-profile-theme-state';

const initialState = {
  theme: 'light',
  accent: 'slate',
  compactMode: false,
};

function getInitialThemeState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        accent: ['slate', 'indigo', 'teal'].includes(parsed.accent)
          ? parsed.accent
          : 'slate',
        compactMode: Boolean(parsed.compactMode),
      };
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return initialState;
}

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light',
      };
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload === 'dark' ? 'dark' : 'light',
      };
    case 'SET_ACCENT':
      return {
        ...state,
        accent: action.payload,
      };
    case 'TOGGLE_COMPACT':
      return {
        ...state,
        compactMode: !state.compactMode,
      };
    case 'RESET_PREFERENCES':
      return initialState;
    default:
      return state;
  }
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, undefined, getInitialThemeState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-accent', state.accent);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const value = {
    ...state,
    dispatch,
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    setAccent: (accent) => dispatch({ type: 'SET_ACCENT', payload: accent }),
    toggleCompact: () => dispatch({ type: 'TOGGLE_COMPACT' }),
    resetPreferences: () => dispatch({ type: 'RESET_PREFERENCES' }),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// oxlint-disable-next-line react/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
