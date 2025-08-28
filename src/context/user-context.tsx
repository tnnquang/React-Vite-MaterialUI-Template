/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from 'react'
import { createContext, useEffect, useState } from 'react'

import { useLocalStorage } from '../hooks/use-storage'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user' | 'manager'
  permissions: string[]
  isEmailVerified: boolean
  createdAt: string
  updatedAt: string
}

interface UserContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (userData: Partial<User>) => void
  token: string | null
}

export const UserContext = createContext<UserContextType | undefined>(undefined)

interface UserProviderProps {
  children: ReactNode
}

export function UserProvider({ children }: UserProviderProps): ReactNode {
  const [user, setUser] = useLocalStorage<User | null>('user', null)
  const [token, setToken] = useLocalStorage<string | null>('auth-token', null)
  const [isLoading, setIsLoading] = useState(false)

  const isAuthenticated = user !== null && token !== null

  function login(userData: User, authToken: string) {
    setUser(userData)
    setToken(authToken)
  }

  function logout() {
    setUser(null)
    setToken(null)
  }

  function updateUser(userData: Partial<User>) {
    if (user) {
      setUser({ ...user, ...userData, updatedAt: new Date().toISOString() })
    }
  }

  // Check token validity on mount (you can implement this based on your backend)
  useEffect(() => {
    if (token && user) {
      setIsLoading(true)
      // Here you would typically validate the token with your backend
      // For now, we'll assume it's valid
      setIsLoading(false)
    }
  }, [token, user])

  const value: UserContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
    token
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
