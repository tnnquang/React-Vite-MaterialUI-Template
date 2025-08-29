// Material-UI Wrapper Components
// These components provide enhanced functionality and customization options

// Basic Layout Components
export { Box, type BoxProps } from './Box'
export {
  Container,
  Stack,
  AppBar,
  Toolbar,
  type ContainerProps,
  type StackProps,
  type AppBarProps,
  type ToolbarProps
} from './Layout'

// Alert Component
export { Alert, type AlertProps } from './Alert'

// Typography and Text Components
export { Typography, type TypographyProps } from './Typography'

// Button Components
export { Button, type ButtonProps } from './Button'
export { IconButton, type IconButtonProps } from './IconButton'

// Card Components
export { Card, CardContent, type CardProps, type CardContentProps } from './Card'

// Paper and Surface Components
export { Paper, type PaperProps } from './Paper'

// Form Components
export { TextField, type TextFieldProps } from './TextField'
export { Select, type SelectProps } from './Select'
export {
  FormControl,
  FormLabel,
  FormHelperText,
  FormGroup,
  FormControlLabel,
  RadioGroup,
  InputLabel,
  Switch,
  Checkbox,
  Radio,
  Slider,
  Rating,
  type FormControlProps,
  type FormLabelProps,
  type FormHelperTextProps,
  type FormGroupProps,
  type FormControlLabelProps,
  type RadioGroupProps,
  type InputLabelProps,
  type SwitchProps,
  type CheckboxProps,
  type SliderProps,
  type RatingProps,
  type RadioProps
} from './Form'

// Dialog Components
export { Dialog, type DialogProps } from './Dialog'
export { default as DialogActions } from './DialogActions'
export { default as DialogContent } from './DialogContent'
export { default as DialogContentText } from './DialogContentText'
export { default as DialogTitle } from './DialogTitle'
export type { DialogActionsProps, DialogContentProps, DialogContentTextProps, DialogTitleProps } from '@mui/material'

// Progress Components
export { Progress, type ProgressProps } from './Progress'
export { default as CircularProgress } from './CircularProgress'
export type { CircularProgressProps } from '@mui/material'

// Feedback Components
export { default as Backdrop } from './Backdrop'
export type { BackdropProps } from '@mui/material'

// Input Components
export { default as InputAdornment } from './InputAdornment'
export type { InputAdornmentProps } from '@mui/material'
export { InputBase, type InputBaseProps } from './InputBase'

// Table Components
export {
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TablePagination,
  type TableProps,
  type TableContainerProps,
  type TableCellProps,
  type TableRowProps,
  type TableBodyProps,
  type TableHeadProps,
  type TablePaginationProps,
  type TableSortLabelProps
} from './Table'

// Display Components
export { Avatar, type AvatarProps } from './Avatar'
export { Badge, type BadgeProps } from './Badge'
export { Chip, type ChipProps } from './Chip'
export { Divider, type DividerProps } from './Divider'
export { Tooltip, type TooltipProps } from './Tooltip'
export { Skeleton, type SkeletonProps } from './Skeleton'
export { default as CssBaseline } from './CssBaseline'
export type { CssBaselineProps } from './CssBaseline'
export { default as Snackbar } from './Snackbar'
export type { SnackbarProps } from './Snackbar'
export { Tag, type TagProps } from './Tag'

// Theme and Styling (these are utilities, not components)
export { useTheme } from '@mui/material/styles'
export { styled } from './Styled'
export type { Theme, SxProps } from '@mui/material/styles'
export * from './Theme'

// Hooks
export { useMediaQuery, type Breakpoint } from './Hooks'

// Stepper Components
export {
  MuiStepperComponents,
  type MuiStepperProps,
  type MuiStepProps,
  type MuiStepLabelProps,
  type MuiStepContentProps
} from './StepperComponents'
