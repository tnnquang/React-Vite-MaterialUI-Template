import type { ReactNode } from 'react'

import {
  Checkbox as MuiCheckbox,
  FormControl as MuiFormControl,
  FormControlLabel as MuiFormControlLabel,
  FormGroup as MuiFormGroup,
  FormHelperText as MuiFormHelperText,
  FormLabel as MuiFormLabel,
  InputLabel as MuiInputLabel,
  Radio as MuiRadio,
  RadioGroup as MuiRadioGroup,
  Rating as MuiRating,
  Slider as MuiSlider,
  Switch as MuiSwitch
} from '@mui/material'
import type {
  CheckboxProps as MuiCheckboxProps,
  FormControlLabelProps as MuiFormControlLabelProps,
  FormControlProps as MuiFormControlProps,
  FormGroupProps as MuiFormGroupProps,
  FormHelperTextProps as MuiFormHelperTextProps,
  FormLabelProps as MuiFormLabelProps,
  InputLabelProps as MuiInputLabelProps,
  RadioGroupProps as MuiRadioGroupProps,
  RadioProps as MuiRadioProps,
  RatingProps as MuiRatingProps,
  SliderProps as MuiSliderProps,
  SwitchProps as MuiSwitchProps
} from '@mui/material'
import { styled } from '@mui/material/styles'

// Extended FormControl props interface
export interface FormControlProps extends MuiFormControlProps {
  /**
   * Show validation state visually
   */
  validation?: 'success' | 'warning' | 'error'
}

// Extended FormLabel props interface
export interface FormLabelProps extends MuiFormLabelProps {
  /**
   * Show required indicator
   */
  showRequired?: boolean
}

// Extended Switch props interface
export interface SwitchProps extends MuiSwitchProps {
  /**
   * Show loading state
   */
  loading?: boolean
}

// Extended Checkbox props interface
export interface CheckboxProps extends MuiCheckboxProps {
  /**
   * Custom checkbox variant
   */
  variant?: 'default' | 'rounded'
}

// Extended Slider props interface
export interface SliderProps extends MuiSliderProps {
  /**
   * Custom track gradient
   */
  gradient?: boolean
}

// Extended Rating props interface
export interface RatingProps extends MuiRatingProps {
  /**
   * Show rating value text
   */
  showValue?: boolean
}

// Styled FormControl component
const StyledFormControl = styled(MuiFormControl, {
  shouldForwardProp: (prop) => !['validation'].includes(prop as string)
})<FormControlProps>(({ theme, validation }) => ({
  ...(validation === 'success' && {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: theme.palette.success.main
      }
    },
    '& .MuiInputLabel-root': {
      color: theme.palette.success.main
    }
  }),
  ...(validation === 'warning' && {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: theme.palette.warning.main
      }
    },
    '& .MuiInputLabel-root': {
      color: theme.palette.warning.main
    }
  }),
  ...(validation === 'error' && {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: theme.palette.error.main
      }
    },
    '& .MuiInputLabel-root': {
      color: theme.palette.error.main
    }
  })
}))

// Styled FormLabel component
const StyledFormLabel = styled(MuiFormLabel, {
  shouldForwardProp: (prop) => !['showRequired'].includes(prop as string)
})<FormLabelProps>(({ theme, showRequired }) => ({
  ...(showRequired && {
    '&::after': {
      content: '" *"',
      color: theme.palette.error.main
    }
  })
}))

// Styled Switch component
const StyledSwitch = styled(MuiSwitch, {
  shouldForwardProp: (prop) => !['loading'].includes(prop as string)
})<SwitchProps>(({ loading }) => ({
  ...(loading && {
    pointerEvents: 'none',
    opacity: 0.6
  })
}))

// Styled Checkbox component
const StyledCheckbox = styled(MuiCheckbox, {
  shouldForwardProp: (prop) => !['variant'].includes(prop as string)
})<CheckboxProps>(({ theme, variant }) => ({
  ...(variant === 'rounded' && {
    '& .MuiSvgIcon-root': {
      borderRadius: theme.shape.borderRadius
    }
  })
}))

// Styled Slider component
const StyledSlider = styled(MuiSlider, {
  shouldForwardProp: (prop) => !['gradient'].includes(prop as string)
})<SliderProps>(({ theme, gradient }) => ({
  ...(gradient && {
    '& .MuiSlider-track': {
      background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
      border: 'none'
    }
  })
}))

// FormControl component
export function FormControl(props: FormControlProps): ReactNode {
  const { children, validation, ...muiProps } = props

  return (
    <StyledFormControl {...(validation && { validation })} {...muiProps}>
      {children}
    </StyledFormControl>
  )
}

// FormLabel component
export function FormLabel(props: FormLabelProps): ReactNode {
  const { children, showRequired = false, ...muiProps } = props

  return (
    <StyledFormLabel showRequired={showRequired} {...muiProps}>
      {children}
    </StyledFormLabel>
  )
}

// FormHelperText component
export function FormHelperText(props: MuiFormHelperTextProps): ReactNode {
  return <MuiFormHelperText {...props} />
}

// FormGroup component
export function FormGroup(props: MuiFormGroupProps): ReactNode {
  return <MuiFormGroup {...props} />
}

// FormControlLabel component
export function FormControlLabel(props: MuiFormControlLabelProps): ReactNode {
  return <MuiFormControlLabel {...props} />
}

// RadioGroup component
export function RadioGroup(props: MuiRadioGroupProps): ReactNode {
  return <MuiRadioGroup {...props} />
}

// InputLabel component
export function InputLabel(props: MuiInputLabelProps): ReactNode {
  return <MuiInputLabel {...props} />
}

// Switch component
export function Switch(props: SwitchProps): ReactNode {
  const { loading = false, ...muiProps } = props

  return <StyledSwitch loading={loading} {...muiProps} />
}

// Checkbox component
export function Checkbox(props: CheckboxProps): ReactNode {
  const { variant = 'default', ...muiProps } = props

  return <StyledCheckbox variant={variant} {...muiProps} />
}

// Radio component
export function Radio(props: MuiRadioProps): ReactNode {
  return <MuiRadio {...props} />
}

// Slider component
export function Slider(props: SliderProps): ReactNode {
  const { gradient = false, ...muiProps } = props

  return <StyledSlider gradient={gradient} {...muiProps} />
}

// Rating component
export function Rating(props: RatingProps): ReactNode {
  const { ...muiProps } = props

  return <MuiRating {...muiProps} />
}

// Export types
export type {
  MuiFormHelperTextProps as FormHelperTextProps,
  MuiFormGroupProps as FormGroupProps,
  MuiFormControlLabelProps as FormControlLabelProps,
  MuiRadioGroupProps as RadioGroupProps,
  MuiInputLabelProps as InputLabelProps,
  MuiRadioProps as RadioProps
}
