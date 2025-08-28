import type { ReactNode } from 'react'

import { Badge as MuiBadge, useTheme } from '@mui/material'
import type { BadgeProps as MuiBadgeProps } from '@mui/material/Badge'
import type { SxProps, Theme } from '@mui/material/styles'

export interface BadgeProps extends Omit<MuiBadgeProps, 'variant'> {
  customVariant?: 'standard' | 'dot' | 'notification' | 'status'
  customSize?: 'small' | 'medium' | 'large'
  pulse?: boolean
  bordered?: boolean
  customPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

export function Badge({
  customVariant = 'standard',
  customSize = 'medium',
  pulse = false,
  bordered = false,
  customPosition = 'top-right',
  children,
  sx,
  ...props
}: BadgeProps): ReactNode {
  const theme = useTheme()

  // Size mapping
  const sizeMap = {
    small: {
      height: 16,
      minWidth: 16,
      fontSize: '0.625rem'
    },
    medium: {
      height: 20,
      minWidth: 20,
      fontSize: '0.75rem'
    },
    large: {
      height: 24,
      minWidth: 24,
      fontSize: '0.875rem'
    }
  }

  // Position mapping
  const anchorOriginMap = {
    'top-left': { vertical: 'top' as const, horizontal: 'left' as const },
    'top-right': { vertical: 'top' as const, horizontal: 'right' as const },
    'bottom-left': { vertical: 'bottom' as const, horizontal: 'left' as const },
    'bottom-right': { vertical: 'bottom' as const, horizontal: 'right' as const }
  }

  const badgeSx: SxProps<Theme> = {
    '& .MuiBadge-badge': {
      // Base styles
      ...sizeMap[customSize],
      transition: theme.transitions.create(['all'], {
        duration: theme.transitions.duration.short
      }),

      // Variant styles
      ...(customVariant === 'dot' && {
        height: 8,
        minWidth: 8,
        padding: 0
      }),

      ...(customVariant === 'notification' && {
        backgroundColor: theme.palette.error.main,
        color: theme.palette.error.contrastText
      }),

      ...(customVariant === 'status' && {
        borderRadius: '50%',
        border: `2px solid ${theme.palette.background.paper}`
      }),

      // Border
      ...(bordered && {
        border: `2px solid ${theme.palette.background.paper}`
      }),

      // Pulse animation
      ...(pulse && {
        animation: 'pulse 2s infinite',
        '@keyframes pulse': {
          '0%': {
            transform: 'scale(1)',
            opacity: 1
          },
          '50%': {
            transform: 'scale(1.1)',
            opacity: 0.7
          },
          '100%': {
            transform: 'scale(1)',
            opacity: 1
          }
        }
      })
    },

    // Custom sx
    ...sx
  }

  return (
    <MuiBadge
      variant={customVariant === 'dot' ? 'dot' : 'standard'}
      anchorOrigin={anchorOriginMap[customPosition]}
      sx={badgeSx}
      {...props}
    >
      {children}
    </MuiBadge>
  )
}

export default Badge
