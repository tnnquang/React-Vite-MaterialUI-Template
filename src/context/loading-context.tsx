/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from 'react'
import { createContext, useCallback, useState } from 'react'

interface LoadingState {
  [key: string]: boolean
}

interface LoadingContextType {
  loadingStates: LoadingState
  isLoading: (key?: string) => boolean
  setLoading: (key: string, loading: boolean) => void
  startLoading: (key: string) => void
  stopLoading: (key: string) => void
  isAnyLoading: boolean
}

export const LoadingContext = createContext<LoadingContextType | undefined>(undefined)

interface LoadingProviderProps {
  children: ReactNode
}

export function LoadingProvider({ children }: LoadingProviderProps): ReactNode {
  const [loadingStates, setLoadingStates] = useState<LoadingState>({})

  const setLoading = useCallback((key: string, loading: boolean) => {
    setLoadingStates((prev) => ({
      ...prev,
      [key]: loading
    }))
  }, [])

  const startLoading = useCallback(
    (key: string) => {
      setLoading(key, true)
    },
    [setLoading]
  )

  const stopLoading = useCallback(
    (key: string) => {
      setLoading(key, false)
    },
    [setLoading]
  )

  const isLoading = useCallback(
    (key?: string) => {
      if (!key) return false
      return loadingStates[key] || false
    },
    [loadingStates]
  )

  const isAnyLoading = Object.values(loadingStates).some(Boolean)

  const value: LoadingContextType = {
    loadingStates,
    isLoading,
    setLoading,
    startLoading,
    stopLoading,
    isAnyLoading
  }

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
}
