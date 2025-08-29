import type { ReactElement, ReactNode } from 'react'
import { forwardRef } from 'react'

import {
  Backdrop,
  Box,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  Grow,
  IconButton,
  Dialog as MuiDialog,
  Slide,
  Typography,
  Zoom
} from '@mui/material'
import type { DialogProps as MuiDialogProps } from '@mui/material/Dialog'
import { styled } from '@mui/material/styles'
import type { TransitionProps } from '@mui/material/transitions'

import { MdClose } from '@/components/icons'

// Transition components
const SlideTransition = forwardRef<unknown, TransitionProps & { children: ReactElement }>(
  function Transition(props, ref) {
    return <Slide direction='up' ref={ref} in={props.in ?? true} children={props.children} />
  }
)

const FadeTransition = forwardRef<unknown, TransitionProps & { children: ReactElement }>(
  function Transition(props, ref) {
    return <Fade ref={ref} in={props.in ?? true} children={props.children} />
  }
)

const GrowTransition = forwardRef<unknown, TransitionProps & { children: ReactElement }>(
  function Transition(props, ref) {
    return <Grow ref={ref} in={props.in ?? true} children={props.children} />
  }
)

const ZoomTransition = forwardRef<unknown, TransitionProps & { children: ReactElement }>(
  function Transition(props, ref) {
    return <Zoom ref={ref} in={props.in ?? true} children={props.children} />
  }
)

// Extended props interface
export interface DialogProps extends Omit<MuiDialogProps, 'title' | 'content' | 'onClose'> {
  /**
   * Dialog title
   */
  title?: ReactNode
  /**
   * Dialog content
   */
  content?: ReactNode
  /**
   * Dialog actions
   */
  actions?: ReactNode
  /**
   * Custom close handler
   */
  onClose?: (event?: object, reason?: 'backdropClick' | 'escapeKeyDown' | 'closeButton') => void
  /**
   * Show close button in header
   */
  showCloseButton?: boolean
  /**
   * Custom dialog variants
   */
  customVariant?: 'standard' | 'fullscreen-mobile' | 'drawer' | 'modal' | 'alert' | 'confirmation'
  /**
   * Dialog size variants
   */
  size?: 'small' | 'medium' | 'large' | 'extra-large' | 'fullwidth'
  /**
   * Transition animation
   */
  transition?: 'slide' | 'fade' | 'grow' | 'zoom'
  /**
   * Loading state
   */
  loading?: boolean
  /**
   * Loading message
   */
  loadingMessage?: string
  /**
   * Disable close on backdrop click
   */
  disableBackdropClose?: boolean
  /**
   * Disable close on escape key
   */
  disableEscapeKeyDown?: boolean
  /**
   * Header actions (additional to close button)
   */
  headerActions?: React.ReactNode
  /**
   * Footer additional content
   */
  footerContent?: React.ReactNode
  /**
   * Dividers
   */
  showDividers?: boolean
  /**
   * Persistent dialog (cannot be closed)
   */
  persistent?: boolean
  /**
   * Auto focus on first element
   */
  autoFocus?: boolean
}

// Styled components
const StyledDialog = styled(MuiDialog)<DialogProps>(({ theme, customVariant, size }) => ({
  // Custom variants
  ...(customVariant === 'fullscreen-mobile' && {
    [theme.breakpoints.down('sm')]: {
      '& .MuiDialog-container': {
        height: '100vh',
        margin: 0
      },
      '& .MuiDialog-paper': {
        height: '100vh',
        maxHeight: '100vh',
        margin: 0,
        borderRadius: 0,
        width: '100%',
        maxWidth: '100%'
      }
    }
  }),

  ...(customVariant === 'drawer' && {
    '& .MuiDialog-container': {
      alignItems: 'flex-start',
      justifyContent: 'flex-end'
    },
    '& .MuiDialog-paper': {
      height: '100vh',
      maxHeight: '100vh',
      margin: 0,
      borderRadius: `${theme.shape.borderRadius}px 0 0 ${theme.shape.borderRadius}px`,
      width: '400px',
      maxWidth: '90vw'
    }
  }),

  ...(customVariant === 'modal' && {
    '& .MuiDialog-paper': {
      borderRadius: (theme.shape.borderRadius as number) * 2,
      boxShadow: theme.shadows[24]
    }
  }),

  ...(customVariant === 'alert' && {
    '& .MuiDialog-paper': {
      borderRadius: theme.shape.borderRadius as number,
      padding: theme.spacing(1),
      minWidth: 320,
      textAlign: 'center'
    }
  }),

  ...(customVariant === 'confirmation' && {
    '& .MuiDialog-paper': {
      borderRadius: theme.shape.borderRadius,
      padding: theme.spacing(1),
      minWidth: 400,
      maxWidth: 500
    }
  }),

  // Size variants
  ...(size === 'small' && {
    '& .MuiDialog-paper': {
      maxWidth: 400
    }
  }),
  ...(size === 'medium' && {
    '& .MuiDialog-paper': {
      maxWidth: 600
    }
  }),
  ...(size === 'large' && {
    '& .MuiDialog-paper': {
      maxWidth: 800
    }
  }),
  ...(size === 'extra-large' && {
    '& .MuiDialog-paper': {
      maxWidth: 1200
    }
  }),
  ...(size === 'fullwidth' && {
    '& .MuiDialog-paper': {
      maxWidth: '95vw',
      width: '95vw'
    }
  })
}))

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 3),
  '& .MuiTypography-root': {
    fontSize: '1.25rem',
    fontWeight: 600
  }
}))

const HeaderActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginLeft: theme.spacing(2)
}))

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  minHeight: 200
}))

const LoadingBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.modal + 1,
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  position: 'absolute'
}))

/**
 * Custom Dialog component wrapper for Material-UI Dialog
 * Provides additional features like loading state, transitions, and custom variants
 */
export function Dialog({
  children,
  title,
  content,
  actions,
  showCloseButton = true,
  customVariant = 'standard',
  size = 'medium',
  transition = 'fade',
  loading = false,
  loadingMessage = 'Loading...',
  disableBackdropClose = false,
  disableEscapeKeyDown = false,
  headerActions,
  footerContent,
  showDividers = true,
  persistent = false,
  onClose,
  open,
  ...props
}: DialogProps): ReactNode {
  // Get transition component
  const getTransitionComponent = () => {
    switch (transition) {
      case 'slide':
        return SlideTransition
      case 'fade':
        return FadeTransition
      case 'grow':
        return GrowTransition
      case 'zoom':
        return ZoomTransition
      default:
        return FadeTransition
    }
  }

  // Handle close for MUI Dialog (different signature)
  const handleMuiClose = (event: object, reason: 'backdropClick' | 'escapeKeyDown') => {
    if (persistent) return

    if (reason === 'backdropClick' && disableBackdropClose) return
    if (reason === 'escapeKeyDown' && disableEscapeKeyDown) return

    onClose?.(event, reason)
  }

  // Handle close button click
  const handleCloseButtonClick = (event: React.MouseEvent) => {
    if (persistent) return
    onClose?.(event, 'closeButton')
  }

  return (
    <StyledDialog
      {...props}
      open={open}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onClose={handleMuiClose as any}
      customVariant={customVariant}
      size={size}
      TransitionComponent={getTransitionComponent()}
      disableEscapeKeyDown={disableEscapeKeyDown || persistent}
      sx={{
        '& .MuiDialog-paper': {
          position: 'relative'
        }
      }}
    >
      {/* Loading overlay */}
      {loading && (
        <LoadingBackdrop open={loading}>
          <LoadingContainer>
            <CircularProgress size={40} />
            <Typography variant='body2' sx={{ mt: 2 }}>
              {loadingMessage}
            </Typography>
          </LoadingContainer>
        </LoadingBackdrop>
      )}

      {/* Header */}
      {title && (
        <StyledDialogTitle>
          <Box sx={{ flex: 1 }}>
            {typeof title === 'string' ? (
              <Typography variant='h6' component='h2'>
                {title}
              </Typography>
            ) : (
              title
            )}
          </Box>

          <HeaderActions>
            {headerActions}
            {showCloseButton && !persistent && (
              <IconButton onClick={handleCloseButtonClick} size='small' sx={{ ml: 1 }}>
                <MdClose size={18} />
              </IconButton>
            )}
          </HeaderActions>
        </StyledDialogTitle>
      )}

      {/* Content */}
      <DialogContent
        dividers={showDividers && !!(title && (content || children))}
        sx={{
          padding: customVariant === 'alert' ? 2 : 3,
          ...(customVariant === 'alert' && {
            textAlign: 'center'
          })
        }}
      >
        {content || children}
      </DialogContent>

      {/* Actions */}
      {(actions || footerContent) && (
        <DialogActions
          sx={{
            padding: 3,
            justifyContent: customVariant === 'alert' ? 'center' : 'flex-end',
            ...(footerContent && {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            })
          }}
        >
          {footerContent && <Box sx={{ flex: 1 }}>{footerContent}</Box>}
          <Box sx={{ display: 'flex', gap: 1 }}>{actions}</Box>
        </DialogActions>
      )}
    </StyledDialog>
  )
}

Dialog.displayName = 'Dialog'

export default Dialog
