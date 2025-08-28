import { useEffect } from 'react'

import { Alert, Button, Snackbar } from '@mui/material'

import { usePWA } from '../../hooks'

interface PWAUpdatePromptProps {
  onUpdateStart?: () => void
  onUpdateDismiss?: () => void
}

export function PWAUpdatePrompt({ onUpdateStart, onUpdateDismiss }: PWAUpdatePromptProps) {
  const { showReload, updateAvailable, appVersion, updateApp, dismissUpdate } = usePWA()

  const handleUpdate = () => {
    onUpdateStart?.()
    updateApp()
  }

  const handleDismiss = () => {
    onUpdateDismiss?.()
    dismissUpdate()
  }

  useEffect(() => {
    if (updateAvailable) {
      console.log('[PWA] Update available, current version:', appVersion)
    }
  }, [updateAvailable, appVersion])

  return (
    <Snackbar
      open={showReload}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{
        '& .MuiSnackbarContent-root': {
          padding: 0
        }
      }}
    >
      <Alert
        severity='info'
        action={
          <>
            <Button color='inherit' size='small' onClick={handleUpdate} sx={{ mr: 1 }}>
              Cập nhật
            </Button>
            <Button color='inherit' size='small' onClick={handleDismiss}>
              Bỏ qua
            </Button>
          </>
        }
        sx={{
          width: '100%',
          alignItems: 'center',
          '& .MuiAlert-message': {
            flex: 1
          }
        }}
      >
        Có phiên bản mới của ứng dụng. Nhấn "Cập nhật" để tải lại trang.
      </Alert>
    </Snackbar>
  )
}
