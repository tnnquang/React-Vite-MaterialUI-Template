import type { ReactNode } from 'react'

import { usePWAUpdate } from '../hooks'

import { PWAContext } from './pwa-context-def'

interface PWAProviderProps {
  children: ReactNode
}

export function PWAProvider({ children }: PWAProviderProps) {
  const pwaData = usePWAUpdate()

  return <PWAContext.Provider value={pwaData}>{children}</PWAContext.Provider>
}
