import { forwardRef } from 'react'

import { type DialogContentProps, DialogContent as MuiDialogContent } from '@mui/material'

const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>((props, ref) => {
  return <MuiDialogContent ref={ref} {...props} />
})

DialogContent.displayName = 'DialogContent'

export default DialogContent
