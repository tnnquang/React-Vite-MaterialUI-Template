import { useCallback, useEffect, useState } from 'react'

export interface PushNotificationOptions {
  title: string
  body?: string
  icon?: string
  badge?: string
  image?: string
  tag?: string
  requireInteraction?: boolean
  actions?: Array<{
    action: string
    title: string
    icon?: string
  }>
  data?: any
}

export interface BackgroundTask {
  taskId: string
  payload: any
  endpoint: string
  retries?: number
}

export interface UsePushNotificationsReturn {
  isSupported: boolean
  permission: NotificationPermission
  subscription: PushSubscription | null
  requestPermission: () => Promise<NotificationPermission>
  subscribe: (vapidKey: string) => Promise<PushSubscription | null>
  unsubscribe: () => Promise<boolean>
  showNotification: (options: PushNotificationOptions) => Promise<void>
  registerBackgroundTask: (task: BackgroundTask) => Promise<void>
}

/**
 * Custom hook for managing push notifications and background sync
 */
export function usePushNotifications(): UsePushNotificationsReturn {
  const [isSupported] = useState(() => {
    return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
  })

  const [permission, setPermission] = useState<NotificationPermission>(() => {
    return isSupported ? Notification.permission : 'denied'
  })

  const [subscription, setSubscription] = useState<PushSubscription | null>(null)

  // Load existing subscription on mount
  useEffect(() => {
    if (!isSupported) return

    const loadSubscription = async () => {
      try {
        const registration = await navigator.serviceWorker.ready
        const existingSubscription = await registration.pushManager.getSubscription()
        setSubscription(existingSubscription)
      } catch (error) {
        console.error('[usePushNotifications] Failed to load subscription:', error)
      }
    }

    loadSubscription()
  }, [isSupported])

  // Request notification permission
  const requestPermission = useCallback(async (): Promise<NotificationPermission> => {
    if (!isSupported) {
      return 'denied'
    }

    try {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result
    } catch (error) {
      console.error('[usePushNotifications] Failed to request permission:', error)
      return 'denied'
    }
  }, [isSupported])

  // Subscribe to push notifications
  const subscribe = useCallback(
    async (vapidKey: string): Promise<PushSubscription | null> => {
      if (!isSupported || permission !== 'granted') {
        console.warn('[usePushNotifications] Cannot subscribe: not supported or permission denied')
        return null
      }

      try {
        const registration = await navigator.serviceWorker.ready

        const pushSubscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidKey) as BufferSource
        })

        setSubscription(pushSubscription)

        console.log('[usePushNotifications] Successfully subscribed to push notifications')
        return pushSubscription
      } catch (error) {
        console.error('[usePushNotifications] Failed to subscribe:', error)
        return null
      }
    },
    [isSupported, permission]
  )

  // Unsubscribe from push notifications
  const unsubscribe = useCallback(async (): Promise<boolean> => {
    if (!subscription) {
      return true
    }

    try {
      const success = await subscription.unsubscribe()

      if (success) {
        setSubscription(null)
        console.log('[usePushNotifications] Successfully unsubscribed')
      }

      return success
    } catch (error) {
      console.error('[usePushNotifications] Failed to unsubscribe:', error)
      return false
    }
  }, [subscription])

  // Show local notification
  const showNotification = useCallback(
    async (options: PushNotificationOptions): Promise<void> => {
      if (!isSupported || permission !== 'granted') {
        throw new Error('Notifications not supported or permission denied')
      }

      try {
        const registration = await navigator.serviceWorker.ready

        await registration.showNotification(options.title, {
          body: options.body,
          icon: options.icon || '/pwa-192x192.svg',
          badge: options.badge || '/pwa-192x192.svg',
          tag: options.tag || 'default',
          requireInteraction: options.requireInteraction || false,
          actions: options.actions || [],
          data: options.data,
          ...(options.image && { image: options.image })
        } as NotificationOptions)
      } catch (error) {
        console.error('[usePushNotifications] Failed to show notification:', error)
        throw error
      }
    },
    [isSupported, permission]
  )

  // Register background task
  const registerBackgroundTask = useCallback(
    async (task: BackgroundTask): Promise<void> => {
      if (!isSupported) {
        throw new Error('Service workers not supported')
      }

      try {
        const registration = await navigator.serviceWorker.ready

        if (registration.active) {
          registration.active.postMessage({
            type: 'REGISTER_BACKGROUND_TASK',
            taskId: task.taskId,
            payload: task.payload,
            endpoint: task.endpoint
          })

          console.log('[usePushNotifications] Background task registered:', task.taskId)
        }
      } catch (error) {
        console.error('[usePushNotifications] Failed to register background task:', error)
        throw error
      }
    },
    [isSupported]
  )

  return {
    isSupported,
    permission,
    subscription,
    requestPermission,
    subscribe,
    unsubscribe,
    showNotification,
    registerBackgroundTask
  }
}

// Utility function to convert VAPID key
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }

  return outputArray
}

/**
 * Hook for listening to service worker messages (background task results, etc.)
 */
export function useServiceWorkerMessages() {
  const [messages, setMessages] = useState<any[]>([])

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return

    const handleMessage = (event: MessageEvent) => {
      const { data } = event

      if (
        data &&
        (data.type === 'BACKGROUND_TASK_COMPLETED' ||
          data.type === 'BACKGROUND_TASK_FAILED' ||
          data.type === 'SW_UPDATED')
      ) {
        setMessages((prev) => [
          ...prev,
          {
            ...data,
            timestamp: Date.now()
          }
        ])
      }
    }

    navigator.serviceWorker.addEventListener('message', handleMessage)

    return () => {
      navigator.serviceWorker.removeEventListener('message', handleMessage)
    }
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  const getMessagesByType = useCallback(
    (type: string) => {
      return messages.filter((msg) => msg.type === type)
    },
    [messages]
  )

  return {
    messages,
    clearMessages,
    getMessagesByType
  }
}
