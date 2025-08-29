import type { ReactNode } from 'react'

import { useMediaQuery } from '@/components/mui'

import { MuiStepperComponents, type MuiStepperProps, useTheme } from '../mui'

const { Stepper: MuiStepper, Step, StepContent, StepLabel } = MuiStepperComponents

export interface StepData {
  label: string
  content?: ReactNode
  optional?: boolean
  completed?: boolean
  error?: boolean
  disabled?: boolean
}

export interface StepperProps extends Omit<MuiStepperProps, 'children' | 'orientation' | 'variant'> {
  steps: StepData[]
  activeStep: number
  variant?: 'horizontal' | 'vertical' | 'auto'
  showContent?: boolean
  alternativeLabel?: boolean
  nonLinear?: boolean
}

export function Stepper({
  steps,
  activeStep,
  variant = 'auto',
  showContent = false,
  alternativeLabel,
  nonLinear = false,
  ...props
}: StepperProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  // Auto-detect orientation based on viewport
  const finalOrientation =
    variant === 'auto' ? (isMobile ? 'vertical' : 'horizontal') : variant === 'vertical' ? 'vertical' : 'horizontal'

  // For mobile, always use vertical with content
  const shouldShowContent = showContent || isMobile
  const shouldUseAlternativeLabel = alternativeLabel && !isMobile

  return (
    <MuiStepper
      activeStep={activeStep}
      orientation={finalOrientation}
      {...(shouldUseAlternativeLabel !== undefined && { alternativeLabel: shouldUseAlternativeLabel })}
      {...(nonLinear !== undefined && { nonLinear })}
      sx={{
        // Mobile optimizations
        ...(isMobile && {
          '& .MuiStepLabel-root': {
            padding: theme.spacing(1, 0)
          },
          '& .MuiStepContent-root': {
            paddingLeft: theme.spacing(4),
            paddingRight: theme.spacing(1),
            marginLeft: theme.spacing(1.5)
          },
          '& .MuiStep-root': {
            '& .MuiStepLabel-label': {
              fontSize: '0.875rem',
              fontWeight: 500
            }
          }
        }),
        // Desktop optimizations
        ...(!isMobile &&
          shouldUseAlternativeLabel && {
            '& .MuiStepLabel-alternativeLabel': {
              textAlign: 'center',
              marginTop: theme.spacing(1)
            }
          })
      }}
      {...props}
    >
      {steps.map((step) => {
        const stepProps: Record<string, unknown> = {}
        const labelProps: Record<string, unknown> = {}

        if (step.completed !== undefined) {
          stepProps.completed = step.completed
        }

        if (step.error) {
          labelProps.error = true
        }

        if (step.optional) {
          labelProps.optional = (
            <span style={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>(Tùy chọn)</span>
          )
        }

        return (
          <Step key={step.label} {...stepProps} {...(step.disabled !== undefined && { disabled: step.disabled })}>
            <StepLabel {...labelProps}>{step.label}</StepLabel>
            {shouldShowContent && step.content && (
              <StepContent
                sx={{
                  // Better spacing for mobile
                  ...(isMobile && {
                    paddingBottom: theme.spacing(2),
                    '& .MuiCollapse-wrapper': {
                      '& .MuiCollapse-wrapperInner': {
                        paddingLeft: 0
                      }
                    }
                  })
                }}
              >
                {step.content}
              </StepContent>
            )}
          </Step>
        )
      })}
    </MuiStepper>
  )
}
