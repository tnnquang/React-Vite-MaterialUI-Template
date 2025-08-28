import { forwardRef } from 'react'

import { type CircularProgressProps, CircularProgress as MuiCircularProgress } from '@mui/material'

const CircularProgress = forwardRef<HTMLSpanElement, CircularProgressProps>((props, ref) => {
  return <MuiCircularProgress ref={ref} {...props} />
})

CircularProgress.displayName = 'CircularProgress'

export default CircularProgress
