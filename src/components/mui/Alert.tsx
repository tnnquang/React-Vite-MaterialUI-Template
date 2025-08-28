import { Alert as MuiAlert, type AlertProps as MuiAlertProps } from '@mui/material'

export type AlertProps = MuiAlertProps

export function Alert(props: AlertProps) {
  return <MuiAlert {...props} />
}
