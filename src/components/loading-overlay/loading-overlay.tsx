import type { ReactNode } from 'react'

import { Backdrop, Box, CircularProgress } from '@/components/mui'
import { Typography } from '@/components/mui'

interface LoadingOverlayProps {
  loading: boolean
  children: ReactNode
  message?: string
  size?: number
  backdrop?: boolean
  className?: string
}

/**
 * LoadingOverlay Component
 * Shows a loading spinner over content
 * Can be used as backdrop or inline overlay
 */
export function LoadingOverlay({
  loading,
  children,
  message = 'Loading...',
  size = 40,
  backdrop = false,
  className
}: LoadingOverlayProps) {
  if (backdrop) {
    return (
      <>
        {children}
        <Backdrop
          sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={loading}
          {...(className && { className })}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CircularProgress color='inherit' size={size} />
            {message && (
              <Typography variant='body2' sx={{ mt: 2 }}>
                {message}
              </Typography>
            )}
          </Box>
        </Backdrop>
      </>
    )
  }

  return (
    <Box {...(className && { className })} sx={{ position: 'relative' }}>
      {children}
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'rgba(255, 255, 255, 0.8)',
            zIndex: 1
          }}
        >
          <CircularProgress size={size} />
          {message && (
            <Typography variant='body2' sx={{ mt: 2 }}>
              {message}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  )
}

export default LoadingOverlay
