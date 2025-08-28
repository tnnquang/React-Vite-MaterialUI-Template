import { forwardRef } from 'react'

import { type DialogContentTextProps, DialogContentText as MuiDialogContentText } from '@mui/material'

const DialogContentText = forwardRef<HTMLParagraphElement, DialogContentTextProps>((props, ref) => {
  return <MuiDialogContentText ref={ref} {...props} />
})

DialogContentText.displayName = 'DialogContentText'

export default DialogContentText
