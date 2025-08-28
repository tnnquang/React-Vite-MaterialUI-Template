import type { ReactNode } from 'react'
import { createContext, useCallback, useState } from 'react'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  persistent?: boolean
  createdAt: Date
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => string
  removeNotification: (id: string) => void
  clearNotifications: () => void
  showSuccess: (title: string, message: string, duration?: number) => string
  showError: (title: string, message: string, persistent?: boolean) => string
  showWarning: (title: string, message: string, duration?: number) => string
  showInfo: (title: string, message: string, duration?: number) => string
}

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: ReactNode
  maxNotifications?: number
}

export function NotificationProvider({ children, maxNotifications = 5 }: NotificationProviderProps): ReactNode {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const generateId = () => `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }, [])

  const addNotification = useCallback(
    (notificationData: Omit<Notification, 'id' | 'createdAt'>) => {
      const id = generateId()
      const notification: Notification = {
        ...notificationData,
        id,
        createdAt: new Date()
      }

      setNotifications((prev) => {
        const newNotifications = [notification, ...prev]
        return newNotifications.slice(0, maxNotifications)
      })

      // Auto remove notification if not persistent
      if (!notification.persistent) {
        const duration = notification.duration || 5000
        setTimeout(() => {
          removeNotification(id)
        }, duration)
      }

      return id
    },
    [maxNotifications, removeNotification]
  )

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  const showSuccess = useCallback(
    (title: string, message: string, duration = 5000) => {
      return addNotification({ type: 'success', title, message, duration })
    },
    [addNotification]
  )

  const showError = useCallback(
    (title: string, message: string, persistent = false) => {
      return addNotification({ type: 'error', title, message, persistent })
    },
    [addNotification]
  )

  const showWarning = useCallback(
    (title: string, message: string, duration = 7000) => {
      return addNotification({ type: 'warning', title, message, duration })
    },
    [addNotification]
  )

  const showInfo = useCallback(
    (title: string, message: string, duration = 5000) => {
      return addNotification({ type: 'info', title, message, duration })
    },
    [addNotification]
  )

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    showSuccess,
    showError,
    showWarning,
    showInfo
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}
