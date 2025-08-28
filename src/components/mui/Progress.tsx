import type { ReactElement } from 'react'

import {
  Box,
  CircularProgress as MuiCircularProgress,
  LinearProgress as MuiLinearProgress,
  Typography,
  useTheme
} from '@mui/material'
import type { CircularProgressProps as MuiCircularProgressProps } from '@mui/material/CircularProgress'
import type { LinearProgressProps as MuiLinearProgressProps } from '@mui/material/LinearProgress'
import type { SxProps, Theme } from '@mui/material/styles'

interface BaseProgressProps {
  type?: 'circular' | 'linear'
  customSize?: 'small' | 'medium' | 'large'
  label?: string
  showValue?: boolean
  customColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'
  thickness?: number
  animated?: boolean
}

export interface ProgressProps extends BaseProgressProps {
  value?: number
  circularProps?: Omit<MuiCircularProgressProps, 'size' | 'color'>
  linearProps?: Omit<MuiLinearProgressProps, 'color'>
}

export function Progress({
  type = 'circular',
  customSize = 'medium',
  label,
  showValue = false,
  customColor = 'primary',
  thickness = 4,
  animated = true,
  circularProps,
  linearProps,
  ...props
}: ProgressProps): ReactElement {
  const theme = useTheme()

  // Size mapping for circular progress
  const circularSizeMap = {
    small: 20,
    medium: 40,
    large: 60
  }

  // Height mapping for linear progress
  const linearHeightMap = {
    small: 4,
    medium: 6,
    large: 8
  }

  const commonSx: SxProps<Theme> = {
    ...(animated && {
      transition: theme.transitions.create(['all'], {
        duration: theme.transitions.duration.standard
      })
    })
  }

  if (type === 'circular') {
    const value = circularProps?.value || props.value || 0

    return (
      <Box display='flex' flexDirection='column' alignItems='center' gap={1}>
        {label && (
          <Typography variant='body2' color='textSecondary'>
            {label}
          </Typography>
        )}
        <Box position='relative' display='inline-flex'>
          <MuiCircularProgress
            variant={circularProps?.variant || 'determinate'}
            size={circularSizeMap[customSize]}
            thickness={thickness}
            color={customColor}
            value={value}
            sx={commonSx}
            {...circularProps}
          />
          {showValue && (
            <Box
              position='absolute'
              top={0}
              left={0}
              bottom={0}
              right={0}
              display='flex'
              alignItems='center'
              justifyContent='center'
            >
              <Typography
                variant='caption'
                component='div'
                color='textSecondary'
                fontSize={customSize === 'small' ? '0.625rem' : customSize === 'medium' ? '0.75rem' : '0.875rem'}
              >
                {`${Math.round(value)}%`}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    )
  }

  // Linear progress
  const value = linearProps?.value || props.value || 0

  return (
    <Box width='100%'>
      {(label || showValue) && (
        <Box display='flex' justifyContent='space-between' alignItems='center' mb={1}>
          {label && (
            <Typography variant='body2' color='textSecondary'>
              {label}
            </Typography>
          )}
          {showValue && (
            <Typography variant='body2' color='textSecondary'>
              {`${Math.round(value)}%`}
            </Typography>
          )}
        </Box>
      )}
      <MuiLinearProgress
        variant={linearProps?.variant || 'determinate'}
        color={customColor}
        value={value}
        sx={{
          height: linearHeightMap[customSize],
          borderRadius: linearHeightMap[customSize] / 2,
          ...commonSx
        }}
        {...linearProps}
      />
    </Box>
  )
}

export default Progress
