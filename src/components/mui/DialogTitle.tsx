import { forwardRef } from 'react'

import { type DialogTitleProps, DialogTitle as MuiDialogTitle } from '@mui/material'

const DialogTitle = forwardRef<HTMLElement, DialogTitleProps>((props, ref) => {
  return <MuiDialogTitle ref={ref} {...props} />
})

DialogTitle.displayName = 'DialogTitle'

export default DialogTitle
