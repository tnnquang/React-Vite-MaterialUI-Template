import { forwardRef } from 'react'

import { type BackdropProps, Backdrop as MuiBackdrop } from '@mui/material'

const Backdrop = forwardRef<HTMLDivElement, BackdropProps>((props, ref) => {
  return <MuiBackdrop ref={ref} {...props} />
})

Backdrop.displayName = 'Backdrop'

export default Backdrop
