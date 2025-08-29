import React, { useCallback, useEffect, useRef, useState } from 'react'

import { useMediaQuery } from '@/components/mui'
import type { SxProps, Theme } from '@/components/mui'

import { Box, InputBase, styled, TextField, Typography, useTheme } from '../mui'

export interface OTPInputProps {
  length?: number
  value?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  disabled?: boolean
  error?: boolean
  helperText?: string
  label?: string
  placeholder?: string
  autoFocus?: boolean
  allowPaste?: boolean
  separator?: string | React.ReactNode
  variant?: 'outlined' | 'filled' | 'standard'
  size?: 'small' | 'medium'
  sx?: SxProps<Theme>
  inputProps?: Record<string, unknown>
  // Mobile specific
  mobileVariant?: 'single' | 'grouped'
  autoSubmit?: boolean
  submitDelay?: number
}

const StyledInput = styled(InputBase)<{ error?: boolean; isMobile?: boolean }>(({ theme, error, isMobile }) => ({
  width: isMobile ? 48 : 56,
  height: isMobile ? 48 : 56,
  margin: theme.spacing(0, 0.5),
  '& .MuiInputBase-input': {
    width: '100%',
    height: '100%',
    padding: 0,
    textAlign: 'center',
    fontSize: isMobile ? '1.25rem' : '1.5rem',
    fontWeight: 600,
    border: `2px solid ${error ? theme.palette.error.main : theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    transition: theme.transitions.create(['border-color', 'background-color'], {
      duration: theme.transitions.duration.short
    }),
    '&:focus': {
      outline: 'none',
      borderColor: error ? theme.palette.error.main : theme.palette.primary.main,
      backgroundColor: theme.palette.action.hover
    },
    '&:disabled': {
      backgroundColor: theme.palette.action.disabledBackground,
      color: theme.palette.text.disabled
    },
    // Mobile touch improvements
    ...(isMobile && {
      fontSize: '1.125rem',
      '-webkit-appearance': 'none',
      '-moz-appearance': 'textfield',
      '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0
      }
    })
  }
}))

export function OTPInput({
  length = 6,
  value = '',
  onChange,
  onComplete,
  disabled = false,
  error = false,
  helperText,
  label,
  placeholder = '',
  autoFocus = false,
  allowPaste = true,
  separator,
  variant = 'outlined',
  size = 'medium',
  sx,
  inputProps,
  mobileVariant = 'grouped',
  autoSubmit = true,
  submitDelay = 300
}: OTPInputProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [internalValue, setInternalValue] = useState(value)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const submitTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Update internal value when prop changes
  useEffect(() => {
    setInternalValue(value)
  }, [value])

  // Auto-submit when complete
  useEffect(() => {
    if (autoSubmit && internalValue.length === length && onComplete) {
      if (submitTimeoutRef.current) {
        clearTimeout(submitTimeoutRef.current)
      }

      submitTimeoutRef.current = setTimeout(() => {
        onComplete(internalValue)
      }, submitDelay)
    }

    return () => {
      if (submitTimeoutRef.current) {
        clearTimeout(submitTimeoutRef.current)
      }
    }
  }, [internalValue, length, onComplete, autoSubmit, submitDelay])

  // Auto-focus first input
  useEffect(() => {
    if (autoFocus && inputRefs.current[0] && !disabled) {
      inputRefs.current[0].focus()
    }
  }, [autoFocus, disabled])

  const handleChange = useCallback(
    (index: number, newValue: string) => {
      // Only allow digits
      const sanitizedValue = newValue.replace(/[^\d]/g, '')

      if (sanitizedValue.length > 1) {
        // Handle multiple characters (paste or fast typing)
        const newInternalValue = internalValue.split('')
        const remainingLength = length - index
        const valuesToInsert = sanitizedValue.slice(0, remainingLength)

        for (let i = 0; i < valuesToInsert.length; i++) {
          if (index + i < length) {
            newInternalValue[index + i] = valuesToInsert[i]
          }
        }

        const finalValue = newInternalValue.slice(0, length).join('')
        setInternalValue(finalValue)
        onChange?.(finalValue)

        // Focus next empty input or last input
        const nextIndex = Math.min(index + valuesToInsert.length, length - 1)
        inputRefs.current[nextIndex]?.focus()
      } else {
        // Single character
        const newInternalValue = internalValue.split('')
        newInternalValue[index] = sanitizedValue
        const finalValue = newInternalValue.slice(0, length).join('')

        setInternalValue(finalValue)
        onChange?.(finalValue)

        // Move to next input if value entered
        if (sanitizedValue && index < length - 1) {
          inputRefs.current[index + 1]?.focus()
        }
      }
    },
    [internalValue, length, onChange]
  )

  const handleKeyDown = useCallback(
    (index: number, event: React.KeyboardEvent) => {
      switch (event.key) {
        case 'Backspace':
          event.preventDefault()
          if (internalValue[index]) {
            // Clear current input
            const newValue = internalValue.split('')
            newValue[index] = ''
            const finalValue = newValue.join('')
            setInternalValue(finalValue)
            onChange?.(finalValue)
          } else if (index > 0) {
            // Move to previous input and clear it
            inputRefs.current[index - 1]?.focus()
            const newValue = internalValue.split('')
            newValue[index - 1] = ''
            const finalValue = newValue.join('')
            setInternalValue(finalValue)
            onChange?.(finalValue)
          }
          break

        case 'Delete':
          event.preventDefault()
          {
            const newValue = internalValue.split('')
            newValue[index] = ''
            const finalValue = newValue.join('')
            setInternalValue(finalValue)
            onChange?.(finalValue)
          }
          break

        case 'ArrowLeft':
          event.preventDefault()
          if (index > 0) {
            inputRefs.current[index - 1]?.focus()
          }
          break

        case 'ArrowRight':
          event.preventDefault()
          if (index < length - 1) {
            inputRefs.current[index + 1]?.focus()
          }
          break

        case 'ArrowUp':
        case 'ArrowDown':
          event.preventDefault()
          break
      }
    },
    [internalValue, length, onChange]
  )

  const handlePaste = useCallback(
    (event: React.ClipboardEvent) => {
      if (!allowPaste) return

      event.preventDefault()
      const pastedData = event.clipboardData.getData('text').replace(/[^\d]/g, '')
      const newValue = pastedData.slice(0, length)

      setInternalValue(newValue)
      onChange?.(newValue)

      // Focus last filled input
      const focusIndex = Math.min(newValue.length - 1, length - 1)
      if (focusIndex >= 0) {
        inputRefs.current[focusIndex]?.focus()
      }
    },
    [allowPaste, length, onChange]
  )

  const handleFocus = useCallback((index: number) => {
    // Select all text on focus for better UX
    inputRefs.current[index]?.select()
  }, [])

  // Mobile single input variant
  if (isMobile && mobileVariant === 'single') {
    return (
      <Box sx={{ width: '100%', ...sx }}>
        {label && (
          <Typography variant='body2' color='text.secondary' gutterBottom>
            {label}
          </Typography>
        )}
        <TextField
          fullWidth
          type='tel'
          inputMode='numeric'
          value={internalValue}
          onChange={(e) => {
            const newValue = e.target.value.replace(/[^\d]/g, '').slice(0, length)
            setInternalValue(newValue)
            onChange?.(newValue)
          }}
          placeholder={placeholder || `Nhập ${length} chữ số`}
          disabled={disabled}
          error={error}
          helperText={helperText}
          variant={variant}
          size={size}
          autoFocus={autoFocus}
          inputProps={{
            maxLength: length,
            style: {
              textAlign: 'center',
              fontSize: '1.25rem',
              fontWeight: 600,
              letterSpacing: '0.5em'
            },
            ...inputProps
          }}
          sx={{
            '& .MuiInputBase-input': {
              textAlign: 'center',
              fontSize: '1.25rem',
              fontWeight: 600,
              letterSpacing: '0.25em'
            }
          }}
        />
      </Box>
    )
  }

  // Grouped inputs variant (default)
  return (
    <Box sx={{ width: '100%', ...sx }}>
      {label && (
        <Typography variant='body2' color='text.secondary' gutterBottom>
          {label}
        </Typography>
      )}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: separator ? 0 : 1,
          flexWrap: 'wrap'
        }}
      >
        {Array.from({ length }).map((_, index) => (
          <React.Fragment key={index}>
            <StyledInput
              inputRef={(el) => {
                inputRefs.current[index] = el
              }}
              value={internalValue[index] || ''}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={() => handleFocus(index)}
              onPaste={index === 0 ? handlePaste : undefined}
              disabled={disabled}
              error={error}
              isMobile={isMobile}
              placeholder={placeholder}
              inputProps={{
                maxLength: 1,
                inputMode: 'numeric',
                type: 'tel',
                autoComplete: 'one-time-code',
                ...inputProps
              }}
            />
            {separator && index < length - 1 && (
              <Box sx={{ mx: 1, display: 'flex', alignItems: 'center' }}>
                {typeof separator === 'string' ? (
                  <Typography variant='h6' color='text.secondary'>
                    {separator}
                  </Typography>
                ) : (
                  separator
                )}
              </Box>
            )}
          </React.Fragment>
        ))}
      </Box>

      {helperText && (
        <Typography
          variant='caption'
          color={error ? 'error' : 'text.secondary'}
          sx={{ mt: 1, display: 'block', textAlign: 'center' }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  )
}
