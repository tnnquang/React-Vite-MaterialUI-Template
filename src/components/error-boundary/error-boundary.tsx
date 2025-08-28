import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

import { Box } from '@/components/mui'
import { Typography } from '@/components/mui'
import { Button } from '@/components/mui'
import { Paper } from '@/components/mui'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) => void
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

/**
 * ErrorBoundary Component
 * Catches JavaScript errors anywhere in the child component tree
 * Displays a fallback UI instead of the component tree that crashed
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo)
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <Paper
          elevation={1}
          sx={{
            p: 4,
            m: 2,
            textAlign: 'center',
            border: '1px solid',
            borderColor: 'error.light'
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Typography variant='h6' color='error' sx={{ mb: 1 }}>
              Oops! Something went wrong
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              We encountered an unexpected error. Please try refreshing the page.
            </Typography>
          </Box>

          {process.env.NODE_ENV === 'development' && this.state.error && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1, textAlign: 'left' }}>
              <Typography variant='caption' component='pre' sx={{ fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
                {this.state.error.message}
                {'\n'}
                {this.state.error.stack}
              </Typography>
            </Box>
          )}

          <Button variant='outlined' onClick={this.handleReset} sx={{ mt: 2 }}>
            Try Again
          </Button>
        </Paper>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
