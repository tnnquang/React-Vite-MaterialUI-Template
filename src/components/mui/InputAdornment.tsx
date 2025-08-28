import { forwardRef } from 'react'

import { type InputAdornmentProps, InputAdornment as MuiInputAdornment } from '@mui/material'

const InputAdornment = forwardRef<HTMLDivElement, InputAdornmentProps>((props, ref) => {
  return <MuiInputAdornment ref={ref} {...props} />
})

InputAdornment.displayName = 'InputAdornment'

export default InputAdornment
