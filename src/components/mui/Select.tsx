import type { ReactElement } from 'react'

import { Select as MuiSelect } from '@mui/material'
import type { SelectProps as MuiSelectProps } from '@mui/material/Select'

export type SelectProps = MuiSelectProps

export function Select(props: SelectProps): ReactElement {
  return <MuiSelect {...props} />
}

export default Select
