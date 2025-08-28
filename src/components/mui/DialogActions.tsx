import { forwardRef } from 'react'

import { type DialogActionsProps, DialogActions as MuiDialogActions } from '@mui/material'

const DialogActions = forwardRef<HTMLDivElement, DialogActionsProps>((props, ref) => {
  return <MuiDialogActions ref={ref} {...props} />
})

DialogActions.displayName = 'DialogActions'

export default DialogActions
