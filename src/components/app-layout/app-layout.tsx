import type { ReactNode } from 'react'

import { PWAUpdatePrompt } from '../pwa-update-prompt/pwa-update-prompt'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      {children}
      <PWAUpdatePrompt />
    </>
  )
}
