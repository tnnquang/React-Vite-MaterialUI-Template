import type { ReactNode } from 'react'

import { CircularProgress, Button as MuiButton } from '@mui/material'
import type { ButtonProps as MuiButtonProps } from '@mui/material'
import { styled } from '@mui/material/styles'

// Extended props interface
export interface ButtonProps extends MuiButtonProps {
  /**
   * Custom size variants (extends MUI sizes)
   */
  customSize?: 'tiny' | 'extra-large'
  /**
   * Loading state
   */
  loading?: boolean
  /**
   * Icon position when both icon and children are present
   */
  iconPosition?: 'start' | 'end'
  /**
   * Custom button variants for specific use cases
   */
  customVariant?: 'gradient' | 'outlined-primary' | 'soft' | 'danger' | 'success' | 'warning'
  /**
   * Full width with responsive behavior
   */
  responsive?: boolean
}

// Styled component with custom variants
const StyledButton = styled(MuiButton)<ButtonProps>(({ theme, customVariant, customSize, responsive }) => ({
  position: 'relative',
  transition: theme.transitions.create(['box-shadow', 'transform'], {
    duration: theme.transitions.duration.short
  }),

  // Custom size variants
  ...(customSize === 'tiny' && {
    padding: theme.spacing(0.5, 1),
    fontSize: '0.75rem',
    minHeight: 24
  }),
  ...(customSize === 'extra-large' && {
    padding: theme.spacing(1.5, 3),
    fontSize: '1.125rem',
    minHeight: 52
  }),

  // Custom variants styling
  ...(customVariant === 'gradient' && {
    background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
    color: theme.palette.primary.contrastText,
    '&:hover': {
      background: `linear-gradient(45deg, ${theme.palette.primary.dark} 30%, ${theme.palette.secondary.dark} 90%)`
    }
  }),
  ...(customVariant === 'outlined-primary' && {
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
    '&:hover': {
      borderColor: theme.palette.primary.dark,
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText
    }
  }),
  ...(customVariant === 'soft' && {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText
    }
  }),
  ...(customVariant === 'danger' && {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.error.dark
    }
  }),
  ...(customVariant === 'success' && {
    backgroundColor: theme.palette.success.main,
    color: theme.palette.success.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.success.dark
    }
  }),
  ...(customVariant === 'warning' && {
    backgroundColor: theme.palette.warning.main,
    color: theme.palette.warning.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.warning.dark
    }
  }),

  // Responsive behavior
  ...(responsive && {
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: 'auto'
    }
  }),

  // Loading state
  '&.MuiButton-loading': {
    color: 'transparent'
  }
}))

const LoadingWrapper = styled('div')<{ customSize?: string }>(({ customSize }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  '& .MuiCircularProgress-root': {
    ...(customSize === 'tiny' && { width: 16, height: 16 }),
    ...(customSize === 'extra-large' && { width: 24, height: 24 })
  }
}))

/**
 * Custom Button component wrapper for Material-UI Button
 * Provides additional styling options, loading state, and custom variants
 */
export function Button({
  children,
  loading = false,
  disabled,
  customSize,
  customVariant,
  iconPosition = 'start',
  startIcon,
  endIcon,
  responsive,
  className,
  ...props
}: ButtonProps): ReactNode {
  // Determine loading spinner color based on variant
  const getSpinnerColor = (): 'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' => {
    if (customVariant === 'outlined-primary' || customVariant === 'soft') {
      return 'primary'
    }
    return 'inherit'
  }

  // Handle icon positioning
  const finalStartIcon = iconPosition === 'start' ? startIcon : undefined
  const finalEndIcon = iconPosition === 'end' ? endIcon || startIcon : endIcon

  return (
    <StyledButton
      {...props}
      {...(customVariant && { customVariant })}
      {...(customSize && { customSize })}
      {...(responsive && { responsive })}
      disabled={disabled || loading}
      startIcon={loading ? undefined : finalStartIcon}
      endIcon={loading ? undefined : finalEndIcon}
      className={`${className || ''} ${loading ? 'MuiButton-loading' : ''}`}
    >
      {loading && (
        <LoadingWrapper {...(customSize && { customSize })}>
          <CircularProgress size='inherit' color={getSpinnerColor()} />
        </LoadingWrapper>
      )}
      {children}
    </StyledButton>
  )
}

Button.displayName = 'Button'

export default Button
