import type { ReactNode } from 'react'

import { Divider as MuiDivider, useTheme } from '@mui/material'
import type { DividerProps as MuiDividerProps } from '@mui/material/Divider'
import type { SxProps, Theme } from '@mui/material/styles'

export interface DividerProps extends MuiDividerProps {
  customVariant?: 'default' | 'bold' | 'dotted' | 'dashed' | 'gradient'
  spacing?: 'none' | 'small' | 'medium' | 'large'
  customColor?: 'default' | 'primary' | 'secondary' | 'light'
  animated?: boolean
}

export function Divider({
  customVariant = 'default',
  spacing = 'medium',
  customColor = 'default',
  animated = false,
  sx,
  ...props
}: DividerProps): ReactNode {
  const theme = useTheme()

  // Spacing mapping
  const spacingMap = {
    none: { margin: 0 },
    small: { margin: theme.spacing(1, 0) },
    medium: { margin: theme.spacing(2, 0) },
    large: { margin: theme.spacing(3, 0) }
  }

  // Color mapping
  const colorMap = {
    default: theme.palette.divider,
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    light: theme.palette.grey[200]
  }

  const dividerSx: SxProps<Theme> = {
    // Base styles
    ...spacingMap[spacing],
    transition: animated
      ? theme.transitions.create(['all'], {
          duration: theme.transitions.duration.short
        })
      : 'none',

    // Variant styles
    ...(customVariant === 'bold' && {
      borderWidth: 2,
      borderColor: colorMap[customColor]
    }),

    ...(customVariant === 'dotted' && {
      borderStyle: 'dotted',
      borderColor: colorMap[customColor]
    }),

    ...(customVariant === 'dashed' && {
      borderStyle: 'dashed',
      borderColor: colorMap[customColor]
    }),

    ...(customVariant === 'gradient' && {
      background: `linear-gradient(90deg, transparent, ${colorMap[customColor]}, transparent)`,
      border: 'none',
      height: 1
    }),

    ...(customColor !== 'default' &&
      customVariant === 'default' && {
        borderColor: colorMap[customColor]
      }),

    // Animation
    ...(animated && {
      '&:hover': {
        opacity: 0.7
      }
    }),

    // Custom sx
    ...sx
  }

  return <MuiDivider sx={dividerSx} {...props} />
}

export default Divider
