import type { ReactElement } from 'react'

import { Paper as MuiPaper, useTheme } from '@mui/material'
import type { PaperProps as MuiPaperProps } from '@mui/material/Paper'
import type { SxProps, Theme } from '@mui/material/styles'

export interface PaperProps extends Omit<MuiPaperProps, 'variant'> {
  customVariant?: 'default' | 'outlined' | 'filled' | 'card'
  customElevation?: 'none' | 'low' | 'medium' | 'high'
  hoverable?: boolean
  fullWidth?: boolean
  fullHeight?: boolean
}

export function Paper({
  customVariant = 'default',
  customElevation = 'low',
  hoverable = false,
  fullWidth = false,
  fullHeight = false,
  children,
  sx,
  ...props
}: PaperProps): ReactElement {
  const theme = useTheme()

  // Elevation mapping
  const elevationMap = {
    none: 0,
    low: 2,
    medium: 4,
    high: 8
  }

  const paperSx: SxProps<Theme> = {
    // Base styles
    transition: theme.transitions.create(['box-shadow', 'transform'], {
      duration: theme.transitions.duration.short
    }),

    // Size variants
    ...(fullWidth && { width: '100%' }),
    ...(fullHeight && { height: '100%' }),

    // Variant styles
    ...(customVariant === 'outlined' && {
      border: `1px solid ${theme.palette.divider}`,
      backgroundColor: 'transparent'
    }),

    ...(customVariant === 'filled' && {
      backgroundColor: theme.palette.background.default
    }),

    ...(customVariant === 'card' && {
      borderRadius: 16,
      boxShadow: theme.shadows[2],
      padding: theme.spacing(3),
      '&:hover': hoverable && {
        boxShadow: theme.shadows[4],
        transform: 'translateY(-2px)'
      }
    }),

    // Hover effects
    ...(hoverable &&
      customVariant !== 'card' && {
        cursor: 'pointer',
        '&:hover': {
          boxShadow: theme.shadows[elevationMap[customElevation] + 2],
          transform: 'translateY(-1px)'
        }
      }),

    // Custom sx
    ...sx
  }

  return (
    <MuiPaper elevation={elevationMap[customElevation]} sx={paperSx} {...props}>
      {children}
    </MuiPaper>
  )
}

export default Paper
