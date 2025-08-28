import type { ReactNode } from 'react'

import { Tooltip as MuiTooltip, useTheme } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import type { TooltipProps as MuiTooltipProps } from '@mui/material/Tooltip'

export interface TooltipProps extends MuiTooltipProps {
  customVariant?: 'standard' | 'rich' | 'warning' | 'error' | 'success' | 'info'
  customSize?: 'small' | 'medium' | 'large'
  arrow?: boolean
  interactive?: boolean
  followCursor?: boolean
}

export function Tooltip({
  customVariant = 'standard',
  customSize = 'medium',
  arrow = true,
  interactive = false,
  followCursor = false,
  children,
  sx,
  ...props
}: TooltipProps): ReactNode {
  const theme = useTheme()

  // Size mapping
  const sizeMap = {
    small: {
      fontSize: '0.75rem',
      padding: theme.spacing(0.5, 1)
    },
    medium: {
      fontSize: '0.875rem',
      padding: theme.spacing(1, 1.5)
    },
    large: {
      fontSize: '1rem',
      padding: theme.spacing(1.5, 2)
    }
  }

  // Variant color mapping
  const variantColors = {
    standard: {
      backgroundColor: theme.palette.grey[700],
      color: theme.palette.common.white
    },
    rich: {
      backgroundColor: theme.palette.background.paper,
      color: theme.palette.text.primary,
      border: `1px solid ${theme.palette.divider}`,
      boxShadow: theme.shadows[4]
    },
    warning: {
      backgroundColor: theme.palette.warning.main,
      color: theme.palette.warning.contrastText
    },
    error: {
      backgroundColor: theme.palette.error.main,
      color: theme.palette.error.contrastText
    },
    success: {
      backgroundColor: theme.palette.success.main,
      color: theme.palette.success.contrastText
    },
    info: {
      backgroundColor: theme.palette.info.main,
      color: theme.palette.info.contrastText
    }
  }

  const tooltipSx: SxProps<Theme> = {
    '& .MuiTooltip-tooltip': {
      // Base styles
      ...sizeMap[customSize],
      ...variantColors[customVariant],
      borderRadius: theme.shape.borderRadius,
      maxWidth: customSize === 'large' ? 300 : customSize === 'medium' ? 200 : 150,
      transition: theme.transitions.create(['all'], {
        duration: theme.transitions.duration.short
      })
    },

    '& .MuiTooltip-arrow': {
      color: variantColors[customVariant].backgroundColor
    },

    // Custom sx
    ...sx
  }

  return (
    <MuiTooltip
      arrow={arrow}
      followCursor={followCursor}
      sx={tooltipSx}
      {...(interactive && {
        enterDelay: 100,
        leaveDelay: 200,
        disableHoverListener: false,
        disableFocusListener: false,
        disableTouchListener: false
      })}
      {...props}
    >
      {children}
    </MuiTooltip>
  )
}

export default Tooltip
