/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from 'react'
import { createContext, useEffect, useState } from 'react'

import { createTheme, CssBaseline, ThemeProvider as MuiThemeProvider } from '@/components/mui'
import type { PaletteMode, Theme } from '@/components/mui'

import { useLocalStorage } from '../hooks/use-storage'

// Detect system theme preference
function getSystemTheme(): PaletteMode {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

// Theme configuration
function createAppTheme(mode: PaletteMode): Theme {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#1976d2' : '#90caf9'
      },
      secondary: {
        main: mode === 'light' ? '#dc004e' : '#f48fb1'
      },
      background: {
        default: mode === 'light' ? '#fafafa' : '#121212',
        paper: mode === 'light' ? '#ffffff' : '#1e1e1e'
      },
      text: {
        primary: mode === 'light' ? '#000000' : '#ffffff',
        secondary: mode === 'light' ? '#666666' : '#b3b3b3'
      }
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 600
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 600
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 600
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 600
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 600
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600
      }
    },
    shape: {
      borderRadius: 8
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: mode === 'light' ? '0 2px 8px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.3)'
          }
        }
      }
    }
  })
}

interface ThemeContextType {
  theme: Theme
  mode: PaletteMode
  toggleTheme: () => void
  setTheme: (mode: PaletteMode) => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
  defaultMode?: PaletteMode
}

export function ThemeProvider({ children, defaultMode }: ThemeProviderProps): ReactNode {
  // Use system theme as fallback if no default provided
  const systemTheme = getSystemTheme()
  const initialMode = defaultMode || systemTheme

  const [mode, setMode] = useLocalStorage<PaletteMode>('theme-mode', initialMode)
  const [theme, setTheme] = useState(() => createAppTheme(mode))

  useEffect(() => {
    setTheme(createAppTheme(mode))

    // Update document attributes for CSS-in-JS and external stylesheets
    document.documentElement.setAttribute('data-theme', mode)
    document.documentElement.style.colorScheme = mode

    // Update theme-color meta tag for mobile browsers
    const themeColorMeta = document.querySelector('meta[name="theme-color"]')
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', mode === 'light' ? '#1976d2' : '#90caf9')
    }
  }, [mode])

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e: MediaQueryListEvent) => {
      // Only auto-switch if user hasn't manually set a preference
      const hasManualPreference = localStorage.getItem('theme-mode')
      if (!hasManualPreference) {
        setMode(e.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [setMode])

  function toggleTheme() {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'))
  }

  function handleSetTheme(newMode: PaletteMode) {
    setMode(newMode)
  }

  const value: ThemeContextType = {
    theme,
    mode,
    toggleTheme,
    setTheme: handleSetTheme
  }

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  )
}
