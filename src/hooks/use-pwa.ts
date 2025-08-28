import { useContext } from 'react'

import { PWAContext } from '../context/pwa-context-def'

export function usePWA() {
  const context = useContext(PWAContext)
  if (!context) {
    throw new Error('usePWA must be used within a PWAProvider')
  }
  return context
}
