import { Snackbar as MuiSnackbar } from '@mui/material'
import type { SnackbarProps as MuiSnackbarProps } from '@mui/material'

export type SnackbarProps = MuiSnackbarProps

/**
 * Enhanced Snackbar component
 * Provides feedback messages to users
 */
export function Snackbar(props: SnackbarProps) {
  return <MuiSnackbar {...props} />
}

export default Snackbar
