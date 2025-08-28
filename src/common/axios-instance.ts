import axios from 'axios'
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'

// Base configuration
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
const TIMEOUT = 30000 // 30 seconds

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token if available
    const token = localStorage.getItem('auth-token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${JSON.parse(token)}`
    }

    // Add request timestamp for debugging
    if (import.meta.env.DEV) {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, {
        data: config.data,
        params: config.params,
        headers: config.headers
      })
    }

    return config
  },
  (error: AxiosError) => {
    console.error('[API Request Error]', error)
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data
      })
    }

    return response
  },
  (error: AxiosError) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response

      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('auth-token')
          localStorage.removeItem('user')
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'
          }
          break

        case 403:
          // Forbidden - show error message
          console.error('Access forbidden:', data)
          break

        case 404:
          // Not found
          console.error('Resource not found:', error.config?.url)
          break

        case 422:
          // Validation error
          console.error('Validation error:', data)
          break

        case 429:
          // Rate limit exceeded
          console.error('Rate limit exceeded. Please try again later.')
          break

        case 500:
        case 502:
        case 503:
        case 504:
          // Server errors
          console.error('Server error:', status, data)
          break

        default:
          console.error('Unexpected error:', status, data)
      }
    } else if (error.request) {
      // Network error
      console.error('Network error - no response received:', error.request)
    } else {
      // Request setup error
      console.error('Request setup error:', error.message)
    }

    // Log error in development
    if (import.meta.env.DEV) {
      console.error('[API Error]', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        config: error.config
      })
    }

    return Promise.reject(error)
  }
)

// Helper functions for common HTTP methods
export const apiClient = {
  get: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    axiosInstance.get<T>(url, config),

  post: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    axiosInstance.post<T>(url, data, config),

  put: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    axiosInstance.put<T>(url, data, config),

  patch: <T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    axiosInstance.patch<T>(url, data, config),

  delete: <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    axiosInstance.delete<T>(url, config)
}

// Utility functions
export function setAuthToken(token: string) {
  axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export function removeAuthToken() {
  delete axiosInstance.defaults.headers.common['Authorization']
}

export function updateBaseURL(newBaseURL: string) {
  axiosInstance.defaults.baseURL = newBaseURL
}

// Export the instance for direct usage if needed
export default axiosInstance
