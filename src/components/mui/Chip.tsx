import type { ReactNode } from 'react'

import { Chip as MuiChip, useTheme } from '@mui/material'
import type { ChipProps as MuiChipProps } from '@mui/material/Chip'
import type { SxProps, Theme } from '@mui/material/styles'

export interface ChipProps extends Omit<MuiChipProps, 'variant' | 'size'> {
  customVariant?: 'filled' | 'outlined' | 'soft' | 'badge'
  customSize?: 'small' | 'medium' | 'large'
  rounded?: boolean
  animated?: boolean
}

export function Chip({
  customVariant = 'filled',
  customSize = 'medium',
  rounded = false,
  animated = false,
  sx,
  ...props
}: ChipProps): ReactNode {
  const theme = useTheme()

  // Size mapping
  const sizeMap = {
    small: {
      height: 24,
      fontSize: '0.75rem'
    },
    medium: {
      height: 32,
      fontSize: '0.875rem'
    },
    large: {
      height: 40,
      fontSize: '1rem'
    }
  }

  const chipSx: SxProps<Theme> = {
    // Base styles
    ...sizeMap[customSize],
    transition: theme.transitions.create(['all'], {
      duration: theme.transitions.duration.short
    }),

    // Rounded variant
    ...(rounded && {
      borderRadius: '50px'
    }),

    // Variant styles
    ...(customVariant === 'soft' && {
      backgroundColor: theme.palette.grey[100],
      color: theme.palette.text.primary,
      border: 'none',
      '&:hover': {
        backgroundColor: theme.palette.grey[200]
      }
    }),

    ...(customVariant === 'badge' && {
      borderRadius: '12px',
      fontSize: '0.75rem',
      height: 20,
      minWidth: 20
    }),

    // Animation
    ...(animated && {
      '&:hover': {
        transform: 'scale(1.05)'
      }
    }),

    // Custom sx
    ...sx
  }

  return <MuiChip variant={customVariant === 'outlined' ? 'outlined' : 'filled'} sx={chipSx} {...props} />
}

export default Chip
