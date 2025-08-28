import { createElement } from 'react'

import { createBrowserRouter } from 'react-router-dom'

import { AboutPage } from '../pages/about'
import { LoginPage } from '../pages/auth/login'
import { RegisterPage } from '../pages/auth/register'
import { ComponentDemoPage } from '../pages/component-demo'
import { DashboardPage } from '../pages/dashboard'
import { HomePage } from '../pages/home'
import { NotFoundPage } from '../pages/not-found'
import { ProfilePage } from '../pages/profile'

import { AuthGuard } from './guards/auth-guard'
import { RootLayout } from './layout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: createElement(RootLayout),
    errorElement: createElement(NotFoundPage),
    children: [
      {
        index: true,
        element: createElement(HomePage),
        loader: async () => {
          // Example loader - fetch data needed for home page
          return { message: 'Welcome to our app!' }
        }
      },
      {
        path: 'about',
        element: createElement(AboutPage)
      },
      {
        path: 'components',
        element: createElement(ComponentDemoPage)
      },
      {
        path: 'auth',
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
        loader: async () => {
          // Protected route loader - check authentication status
          const token = localStorage.getItem('token')
          if (!token) {
            throw new Response('Unauthorized', { status: 401 })
          }

          // Fetch dashboard data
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
      },
      {
        path: 'profile',
        element: createElement(AuthGuard, { children: createElement(ProfilePage) }),
        loader: async () => {
          // Load user profile data
          const token = localStorage.getItem('token')
          if (!token) {
            throw new Response('Unauthorized', { status: 401 })
          }

          return {
            user: {
              id: '1',
              name: 'John Doe',
              email: 'john@example.com'
            }
          }
        }
      }
    ]
  }
])
