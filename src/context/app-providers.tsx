import type { ReactNode } from 'react'

import { LoadingProvider } from './loading-context'
import { NotificationProvider } from './notification-context'
import { PWAProvider } from './pwa-context'
import { ThemeProvider } from './theme-context'
import { UserProvider } from './user-context'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps): ReactNode {
  return (
    <ThemeProvider>
      <UserProvider>
        <LoadingProvider>
          <NotificationProvider>
            <PWAProvider>{children}</PWAProvider>
          </NotificationProvider>
        </LoadingProvider>
      </UserProvider>
    </ThemeProvider>
  )
}
