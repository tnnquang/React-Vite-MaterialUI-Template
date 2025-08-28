/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from 'react'
import { createContext, useEffect, useState } from 'react'

import { CssBaseline } from '@mui/material'
import type { PaletteMode, Theme } from '@mui/material'
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import { createTheme } from '@mui/material/styles'

import { useLocalStorage } from '../hooks/use-storage'

// Theme configuration
const createAppTheme = (mode: PaletteMode): Theme =>
  createTheme({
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

export function ThemeProvider({ children, defaultMode = 'light' }: ThemeProviderProps): ReactNode {
  const [mode, setMode] = useLocalStorage<PaletteMode>('theme-mode', defaultMode)
  const [theme, setTheme] = useState(() => createAppTheme(mode))

  useEffect(() => {
    setTheme(createAppTheme(mode))
  }, [mode])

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
