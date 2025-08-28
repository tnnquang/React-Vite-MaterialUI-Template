import type { ReactNode } from 'react'

import { Avatar as MuiAvatar, useTheme } from '@mui/material'
import type { AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'
import type { SxProps, Theme } from '@mui/material/styles'

export interface AvatarProps extends Omit<MuiAvatarProps, 'variant'> {
  customVariant?: 'circular' | 'rounded' | 'square'
  customSize?: 'small' | 'medium' | 'large' | 'extra-large'
  status?: 'online' | 'offline' | 'away' | 'busy'
  bordered?: boolean
  gradient?: boolean
  hoverable?: boolean
}

export function Avatar({
  customVariant = 'circular',
  customSize = 'medium',
  status,
  bordered = false,
  gradient = false,
  hoverable = false,
  children,
  sx,
  ...props
}: AvatarProps): ReactNode {
  const theme = useTheme()

  // Size mapping
  const sizeMap = {
    small: {
      width: 32,
      height: 32,
      fontSize: '0.875rem'
    },
    medium: {
      width: 40,
      height: 40,
      fontSize: '1rem'
    },
    large: {
      width: 56,
      height: 56,
      fontSize: '1.25rem'
    },
    'extra-large': {
      width: 80,
      height: 80,
      fontSize: '1.5rem'
    }
  }

  // Status colors
  const statusColors = {
    online: theme.palette.success.main,
    offline: theme.palette.grey[400],
    away: theme.palette.warning.main,
    busy: theme.palette.error.main
  }

  const avatarSx: SxProps<Theme> = {
    // Base styles
    ...sizeMap[customSize],
    position: 'relative',
    transition: theme.transitions.create(['all'], {
      duration: theme.transitions.duration.short
    }),

    // Variant styles
    ...(customVariant === 'circular' && {
      borderRadius: '50%'
    }),
    ...(customVariant === 'rounded' && {
      borderRadius: theme.shape.borderRadius
    }),
    ...(customVariant === 'square' && {
      borderRadius: 0
    }),

    // Border
    ...(bordered && {
      border: `2px solid ${theme.palette.background.paper}`,
      boxShadow: theme.shadows[2]
    }),

    // Gradient
    ...(gradient && {
      background: `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`
    }),

    // Hover effect
    ...(hoverable && {
      cursor: 'pointer',
      '&:hover': {
        transform: 'scale(1.05)',
        boxShadow: theme.shadows[4]
      }
    }),

    // Status indicator
    ...(status && {
      '&::after': {
        content: '""',
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: Math.max(sizeMap[customSize].width * 0.25, 8),
        height: Math.max(sizeMap[customSize].height * 0.25, 8),
        borderRadius: '50%',
        backgroundColor: statusColors[status],
        border: `2px solid ${theme.palette.background.paper}`
      }
    }),

    // Custom sx
    ...sx
  }

  return (
    <MuiAvatar variant={customVariant} sx={avatarSx} {...props}>
      {children}
    </MuiAvatar>
  )
}

export default Avatar
