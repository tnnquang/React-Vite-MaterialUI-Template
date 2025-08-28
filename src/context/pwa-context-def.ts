import { createContext } from 'react'

export interface PWAContextValue {
  updateAvailable: boolean
  waitingWorker: ServiceWorker | null
  showReload: boolean
  appVersion: string | null
  updateApp: () => void
  dismissUpdate: () => void
  checkForUpdates: () => void
}

export const PWAContext = createContext<PWAContextValue | null>(null)
