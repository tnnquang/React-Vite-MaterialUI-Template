import type { ReactNode } from 'react'

import { Typography as MuiTypography } from '@mui/material'
import type { TypographyProps as MuiTypographyProps } from '@mui/material'
import { styled } from '@mui/material/styles'

// Extended props interface
export interface TypographyProps extends MuiTypographyProps {
  /**
   * Custom variants for specific use cases
   */
  customVariant?: 'pageTitle' | 'sectionTitle' | 'cardTitle' | 'label' | 'caption' | 'error' | 'success' | 'warning'
  /**
   * Make text truncated with ellipsis
   */
  truncate?: boolean
  /**
   * Maximum lines before truncation
   */
  maxLines?: number
  children?: ReactNode
}

// Styled component with custom variants
const StyledTypography = styled(MuiTypography)<TypographyProps>(({ theme, customVariant, truncate, maxLines }) => ({
  // Custom variants styling
  ...(customVariant === 'pageTitle' && {
    fontSize: theme.typography.h4.fontSize,
    fontWeight: 600,
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(2)
  }),
  ...(customVariant === 'sectionTitle' && {
    fontSize: theme.typography.h6.fontSize,
    fontWeight: 500,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(1)
  }),
  ...(customVariant === 'cardTitle' && {
    fontSize: theme.typography.subtitle1.fontSize,
    fontWeight: 500,
    color: theme.palette.text.primary
  }),
  ...(customVariant === 'label' && {
    fontSize: theme.typography.body2.fontSize,
    fontWeight: 500,
    color: theme.palette.text.secondary
  }),
  ...(customVariant === 'caption' && {
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.disabled
  }),
  ...(customVariant === 'error' && {
    color: theme.palette.error.main
  }),
  ...(customVariant === 'success' && {
    color: theme.palette.success.main
  }),
  ...(customVariant === 'warning' && {
    color: theme.palette.warning.main
  }),

  // Truncation styles
  ...(truncate && {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }),

  // Multi-line truncation with line clamp
  ...(maxLines &&
    maxLines > 1 && {
      overflow: 'hidden',
      display: '-webkit-box',
      WebkitLineClamp: maxLines,
      WebkitBoxOrient: 'vertical',
      textOverflow: 'ellipsis'
    })
}))

/**
 * Custom Typography component wrapper for Material-UI Typography
 * Provides additional styling options and custom variants
 */
export function Typography({ customVariant, truncate, maxLines, children, ...props }: TypographyProps): ReactNode {
  return (
    <StyledTypography
      {...(customVariant && { customVariant })}
      {...(truncate && { truncate })}
      {...(maxLines && { maxLines })}
      {...props}
    >
      {children}
    </StyledTypography>
  )
}

Typography.displayName = 'Typography'

export default Typography
