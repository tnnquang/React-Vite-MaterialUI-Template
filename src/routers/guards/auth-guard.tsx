import { Navigate } from 'react-router-dom'

import { useAppSelector } from '../../lib/redux'

interface AuthGuardProps {
  children: React.ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to='/auth/login' replace />
  }

  return <>{children}</>
}
