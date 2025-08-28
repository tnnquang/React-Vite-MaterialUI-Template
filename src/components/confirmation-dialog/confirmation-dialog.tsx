import type { ReactNode } from 'react'

import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@/components/mui'
import { Button } from '@/components/mui'

interface ConfirmationDialogProps {
  open: boolean
  title: string
  message: string | ReactNode
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
  severity?: 'info' | 'warning' | 'error'
  loading?: boolean
}

/**
 * ConfirmationDialog Component
 * A reusable confirmation dialog for user actions
 * Supports different severity levels and loading states
 */
export function ConfirmationDialog({
  open,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  severity = 'info',
  loading = false
}: ConfirmationDialogProps) {
  const getConfirmButtonColor = () => {
    switch (severity) {
      case 'error':
        return 'error'
      case 'warning':
        return 'warning'
      default:
        return 'primary'
    }
  }

  return (
    <Dialog
      open={open}
      {...(!loading && onCancel && { onClose: onCancel })}
      maxWidth='sm'
      fullWidth
      disableEscapeKeyDown={loading}
    >
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        {typeof message === 'string' ? <DialogContentText>{message}</DialogContentText> : message}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} disabled={loading} color='inherit'>
          {cancelText}
        </Button>
        <Button onClick={onConfirm} disabled={loading} color={getConfirmButtonColor()} variant='contained' autoFocus>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmationDialog
