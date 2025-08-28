import { useCallback, useEffect, useState } from 'react'

import type { Workbox } from 'workbox-window'

interface PWAUpdateInfo {
  updateAvailable: boolean
  waitingWorker: ServiceWorker | null
  showReload: boolean
  appVersion: string | null
}

interface PWAActions {
  updateApp: () => void
  dismissUpdate: () => void
  checkForUpdates: () => void
}

/**
 * Hook for managing PWA updates and version control
 * Handles the case when a new version is deployed while user is using the app
 */
export function usePWAUpdate(): PWAUpdateInfo & PWAActions {
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null)
  const [showReload, setShowReload] = useState(false)
  const [appVersion, setAppVersion] = useState<string | null>(null)
  const [wb, setWb] = useState<Workbox | null>(null)

  // Get current app version from service worker
  const getCurrentVersion = useCallback(async () => {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      try {
        const messageChannel = new MessageChannel()

        return new Promise<void>((resolve) => {
          messageChannel.port1.onmessage = (event) => {
            if (event.data?.version) {
              setAppVersion(event.data.version)
            }
            resolve()
          }

          navigator.serviceWorker.controller?.postMessage({ type: 'GET_VERSION' }, [messageChannel.port2])
        })
      } catch (error) {
        console.error('[PWA] Failed to get version:', error)
      }
    }
  }, [])

  // Check for updates manually
  const checkForUpdates = useCallback(async () => {
    if (wb) {
      try {
        await wb.update()
        // Check if there's a waiting service worker
        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.getRegistration()
          if (registration?.waiting) {
            setWaitingWorker(registration.waiting)
            setUpdateAvailable(true)
            setShowReload(true)
          }
        }
      } catch (error) {
        console.error('[PWA] Failed to check for updates:', error)
      }
    }
  }, [wb])

  // Initialize workbox
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      import('workbox-window').then(({ Workbox }) => {
        const workbox = new Workbox('/sw.js')
        setWb(workbox)

        // Service worker is waiting to take control
        workbox.addEventListener('waiting', (event) => {
          console.log('[PWA] New service worker is waiting')
          setWaitingWorker(event.sw || null)
          setUpdateAvailable(true)
          setShowReload(true)
        })

        // Service worker has taken control
        workbox.addEventListener('controlling', () => {
          console.log('[PWA] Service worker is controlling')
          window.location.reload()
        })

        // Service worker updated
        workbox.addEventListener('message', (event) => {
          if (event.data?.type === 'SW_UPDATED') {
            console.log('[PWA] Service worker updated')
            setUpdateAvailable(true)
            setShowReload(true)
          }
        })

        // Register service worker
        workbox
          .register()
          .then(() => {
            console.log('[PWA] Service worker registered successfully')

            // Get current version
            getCurrentVersion()

            // Check for updates periodically
            setInterval(() => {
              checkForUpdates()
            }, 60000) // Check every minute
          })
          .catch((error) => {
            console.error('[PWA] Service worker registration failed:', error)
          })
      })
    }
  }, [getCurrentVersion, checkForUpdates])

  // Update the app
  const updateApp = useCallback(() => {
    if (waitingWorker) {
      // Tell the waiting service worker to skip waiting
      waitingWorker.postMessage({ type: 'SKIP_WAITING' })

      // Wait for it to take control and reload
      waitingWorker.addEventListener('statechange', () => {
        if (waitingWorker.state === 'activated') {
          window.location.reload()
        }
      })
    } else if (wb) {
      // Force update if no waiting worker
      wb.messageSkipWaiting()
    }
  }, [waitingWorker, wb])

  // Dismiss the update notification
  const dismissUpdate = useCallback(() => {
    setShowReload(false)
    setUpdateAvailable(false)
  }, [])

  // Handle navigation errors (version mismatch)
  useEffect(() => {
    const handleNavigationError = (event: ErrorEvent) => {
      // Check if error is related to chunk loading (common when new version is deployed)
      if (event.error?.message?.includes('Loading chunk') || event.error?.message?.includes('ChunkLoadError')) {
        console.log('[PWA] Chunk load error detected, checking for updates')
        setUpdateAvailable(true)
        setShowReload(true)
      }
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      // Check for chunk loading errors in promises
      if (event.reason?.message?.includes('Loading chunk') || event.reason?.name === 'ChunkLoadError') {
        console.log('[PWA] Chunk load error in promise, checking for updates')
        setUpdateAvailable(true)
        setShowReload(true)
      }
    }

    window.addEventListener('error', handleNavigationError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    return () => {
      window.removeEventListener('error', handleNavigationError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [])

  return {
    updateAvailable,
    waitingWorker,
    showReload,
    appVersion,
    updateApp,
    dismissUpdate,
    checkForUpdates
  }
}
