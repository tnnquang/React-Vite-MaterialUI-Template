import { CssBaseline as MuiCssBaseline } from '@mui/material'
import type { CssBaselineProps as MuiCssBaselineProps } from '@mui/material'

export type CssBaselineProps = MuiCssBaselineProps

/**
 * Enhanced CssBaseline component
 * Provides consistent CSS baseline across browsers
 */
export function CssBaseline({ children, ...props }: CssBaselineProps) {
  return <MuiCssBaseline {...props}>{children}</MuiCssBaseline>
}

export default CssBaseline
