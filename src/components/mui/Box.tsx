import { Box as MuiBox, type BoxProps as MuiBoxProps } from '@mui/material'

export type BoxProps = MuiBoxProps

export function Box(props: BoxProps) {
  return <MuiBox {...props} />
}
