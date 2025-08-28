import { createElement } from 'react'

import { createBrowserRouter, redirect } from 'react-router-dom'

import { AboutPage } from '../pages/about'
import { LoginPage } from '../pages/auth/login'
import { RegisterPage } from '../pages/auth/register'
import { DashboardPage } from '../pages/dashboard'
import { HomePage } from '../pages/home'
import { NotFoundPage } from '../pages/not-found'
import { ProfilePage } from '../pages/profile'

import { AuthGuard } from './guards/auth-guard'
import { RootLayout } from './layout'

// Utility functions for loaders
const requireAuth = () => {
  const token = localStorage.getItem('token')
  if (!token) {
    throw redirect('/auth/login')
  }
  return token
}

const redirectIfAuthenticated = () => {
  const token = localStorage.getItem('token')
  if (token) {
    throw redirect('/dashboard')
  }
  return null
}

// Loaders
const homeLoader = async () => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100))
  return { message: 'Chào mừng đến với ứng dụng hóa đơn điện tử!' }
}

const dashboardLoader = async () => {
  requireAuth()

  // Simulate fetching dashboard data
  await new Promise((resolve) => setTimeout(resolve, 200))

  return {
    dashboardData: {
      stats: {
        totalUsers: 1234,
        totalOrders: 5678,
        revenue: 91011
      }
    }
  }
}

const profileLoader = async () => {
  requireAuth()

  // Simulate fetching user profile
  await new Promise((resolve) => setTimeout(resolve, 150))

  return {
    user: {
      id: '1',
      name: 'Nguyen Van A',
      email: 'nguyenvana@example.com'
    }
  }
}

const authLoader = async () => {
  redirectIfAuthenticated()
  return null
}

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: createElement(RootLayout),
      errorElement: createElement(NotFoundPage),
      children: [
        {
          index: true,
          element: createElement(HomePage),
          loader: homeLoader
        },
        {
          path: 'about',
          element: createElement(AboutPage)
        },
        {
          path: 'auth',
          loader: authLoader,
          children: [
            {
              path: 'login',
              element: createElement(LoginPage)
            },
            {
              path: 'register',
              element: createElement(RegisterPage)
            }
          ]
        },
        {
          path: 'dashboard',
          element: createElement(AuthGuard, { children: createElement(DashboardPage) }),
          loader: dashboardLoader
        },
        {
          path: 'profile',
          element: createElement(AuthGuard, { children: createElement(ProfilePage) }),
          loader: profileLoader
        }
      ]
    }
  ],
  {
    future: {
      // Enable future flags for React Router v7
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_skipActionErrorRevalidation: true
    }
  }
)
