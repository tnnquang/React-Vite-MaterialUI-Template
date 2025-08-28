import type { ReactNode } from 'react'

import { IconButton as MuiIconButton, useTheme } from '@mui/material'
import type { IconButtonProps as MuiIconButtonProps } from '@mui/material/IconButton'
import type { SxProps, Theme } from '@mui/material/styles'

export interface IconButtonProps extends Omit<MuiIconButtonProps, 'size'> {
  customSize?: 'small' | 'medium' | 'large' | 'extra-large'
  customVariant?: 'standard' | 'filled' | 'outlined' | 'soft' | 'floating'
  rounded?: boolean
  animated?: boolean
  badge?: boolean
  loading?: boolean
}

export function IconButton({
  customSize = 'medium',
  customVariant = 'standard',
  rounded = false,
  animated = false,
  badge = false,
  loading = false,
  children,
  sx,
  ...props
}: IconButtonProps): ReactNode {
  const theme = useTheme()

  // Size mapping
  const sizeMap = {
    small: {
      width: 32,
      height: 32,
      fontSize: '1rem'
    },
    medium: {
      width: 40,
      height: 40,
      fontSize: '1.25rem'
    },
    large: {
      width: 48,
      height: 48,
      fontSize: '1.5rem'
    },
    'extra-large': {
      width: 56,
      height: 56,
      fontSize: '1.75rem'
    }
  }

  const buttonSx: SxProps<Theme> = {
    // Base styles
    ...sizeMap[customSize],
    transition: theme.transitions.create(['all'], {
      duration: theme.transitions.duration.short
    }),

    // Rounded variant
    ...(rounded && {
      borderRadius: '50%'
    }),

    // Variant styles
    ...(customVariant === 'filled' && {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText,
      '&:hover': {
        backgroundColor: theme.palette.primary.dark
      }
    }),

    ...(customVariant === 'outlined' && {
      border: `1px solid ${theme.palette.divider}`,
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
        borderColor: theme.palette.primary.main
      }
    }),

    ...(customVariant === 'soft' && {
      backgroundColor: theme.palette.primary.main + '10',
      color: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: theme.palette.primary.main + '20'
      }
    }),

    ...(customVariant === 'floating' && {
      boxShadow: theme.shadows[4],
      '&:hover': {
        boxShadow: theme.shadows[8],
        transform: 'translateY(-2px)'
      }
    }),

    // Animation
    ...(animated && {
      '&:hover': {
        transform: 'scale(1.1)'
      }
    }),

    // Badge positioning
    ...(badge && {
      position: 'relative',
      '&::after': {
        content: '""',
        position: 'absolute',
        top: 4,
        right: 4,
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: theme.palette.error.main
      }
    }),

    // Loading state
    ...(loading && {
      opacity: 0.6,
      pointerEvents: 'none'
    }),

    // Custom sx
    ...sx
  }

  return (
    <MuiIconButton
      size={customSize === 'extra-large' ? 'large' : customSize}
      sx={buttonSx}
      disabled={loading}
      {...props}
    >
      {children}
    </MuiIconButton>
  )
}

export default IconButton
