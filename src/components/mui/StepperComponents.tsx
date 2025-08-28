// Material-UI Stepper Components Wrapper
// Enhanced Stepper components with consistent theming and functionality
import {
  Step as MuiStep,
  StepContent as MuiStepContent,
  type StepContentProps as MuiStepContentProps,
  StepLabel as MuiStepLabel,
  type StepLabelProps as MuiStepLabelProps,
  Stepper as MuiStepper,
  type StepperProps as MuiStepperProps,
  type StepProps as MuiStepProps
} from '@mui/material'

// Re-export with consistent interface
export const MuiStepperComponents = {
  Stepper: MuiStepper,
  Step: MuiStep,
  StepLabel: MuiStepLabel,
  StepContent: MuiStepContent
}

export type { MuiStepperProps, MuiStepProps, MuiStepLabelProps, MuiStepContentProps }
