import type { ReactElement } from 'react'

import { TextField as MuiTextField } from '@mui/material'
import type { TextFieldProps as MuiTextFieldProps } from '@mui/material'

export type TextFieldProps = MuiTextFieldProps

export function TextField(props: TextFieldProps): ReactElement {
  return <MuiTextField {...props} />
}

export default TextField
