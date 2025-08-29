import { useState } from 'react'

import { AdvancedFeaturesDemo } from '../components/advanced-features-demo/advanced-features-demo'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from '../components/mui'
import { OTPInput } from '../components/otp-input/otp-input'
import { type StepData, Stepper } from '../components/stepper/stepper'

export function ComponentDemoPage() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  // Stepper state
  const [activeStep, setActiveStep] = useState(0)
  const [stepperVariant, setStepperVariant] = useState<'horizontal' | 'vertical' | 'auto'>('auto')

  // OTP state
  const [otpValue, setOtpValue] = useState('')
  const [otpCompleted, setOtpCompleted] = useState(false)
  const [otpVariant, setOtpVariant] = useState<'grouped' | 'single'>('grouped')
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const stepperSteps: StepData[] = [
    {
      label: 'Thông tin cá nhân',
      content: (
        <Box sx={{ py: 2 }}>
          <Typography variant='body2' color='text.secondary'>
            Nhập thông tin cá nhân của bạn
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button variant='contained' onClick={() => setActiveStep(1)}>
              Tiếp tục
            </Button>
            <Button variant='outlined' onClick={() => setActiveStep(0)}>
              Quay lại
            </Button>
          </Box>
        </Box>
      )
    },
    {
      label: 'Xác thực OTP',
      content: (
        <Box sx={{ py: 2 }}>
          <Typography variant='body2' color='text.secondary' gutterBottom>
            Nhập mã OTP được gửi đến số điện thoại của bạn
          </Typography>
          <OTPInput
            length={6}
            value={otpValue}
            onChange={setOtpValue}
            onComplete={(value) => {
              setOtpCompleted(true)
              console.log('OTP Complete:', value)
              // Simulate API call
              setSubmissionStatus('submitting')
              setTimeout(() => {
                setSubmissionStatus('success')
                setActiveStep(2)
              }, 1500)
            }}
            label='Mã OTP'
            helperText={`Đã nhập ${otpValue.length}/6 số`}
            autoSubmit
            autoFocus
            mobileVariant={otpVariant}
          />
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <Button variant='contained' onClick={() => setActiveStep(2)} disabled={otpValue.length !== 6}>
              Xác nhận
            </Button>
            <Button variant='outlined' onClick={() => setActiveStep(0)}>
              Quay lại
            </Button>
          </Box>
        </Box>
      ),
      error: submissionStatus === 'error'
    },
    {
      label: 'Hoàn thành',
      content: (
        <Box sx={{ py: 2 }}>
          <Typography variant='body2' color='text.secondary'>
            Xác thực thành công! Tài khoản của bạn đã được kích hoạt.
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Button
              variant='contained'
              onClick={() => {
                setActiveStep(0)
                setOtpValue('')
                setOtpCompleted(false)
                setSubmissionStatus('idle')
              }}
            >
              Bắt đầu lại
            </Button>
          </Box>
        </Box>
      ),
      completed: true
    }
  ]

  return (
    <Container maxWidth='lg' sx={{ py: 4 }}>
      <Typography variant='h4' component='h1' gutterBottom>
        Component Demo - Mobile & Desktop
      </Typography>

      <Typography variant='body1' color='text.secondary' paragraph>
        Demo các component tối ưu cho cả desktop và mobile (webview)
      </Typography>

      <Chip label={isMobile ? '📱 Mobile View' : '🖥️ Desktop View'} color='primary' sx={{ mb: 3 }} />

      <Stack spacing={4}>
        {/* Stepper Demo */}
        <Card>
          <CardContent>
            <Typography variant='h5' gutterBottom>
              🔢 Stepper Component
            </Typography>

            <Typography variant='body2' color='text.secondary' paragraph>
              Responsive stepper tự động chuyển từ horizontal (desktop) sang vertical (mobile)
            </Typography>

            {/* Stepper Controls */}
            <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                size='small'
                variant={stepperVariant === 'auto' ? 'contained' : 'outlined'}
                onClick={() => setStepperVariant('auto')}
              >
                Auto
              </Button>
              <Button
                size='small'
                variant={stepperVariant === 'horizontal' ? 'contained' : 'outlined'}
                onClick={() => setStepperVariant('horizontal')}
              >
                Horizontal
              </Button>
              <Button
                size='small'
                variant={stepperVariant === 'vertical' ? 'contained' : 'outlined'}
                onClick={() => setStepperVariant('vertical')}
              >
                Vertical
              </Button>
            </Box>

            {/* Stepper Component */}
            <Stepper
              steps={stepperSteps}
              activeStep={activeStep}
              variant={stepperVariant}
              showContent
              sx={{ width: '100%' }}
            />

            {submissionStatus === 'submitting' && (
              <Alert severity='info' sx={{ mt: 2 }}>
                Đang xác thực OTP...
              </Alert>
            )}

            {submissionStatus === 'success' && (
              <Alert severity='success' sx={{ mt: 2 }}>
                Xác thực thành công!
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* OTP Input Demo */}
        <Card>
          <CardContent>
            <Typography variant='h5' gutterBottom>
              🔐 OTP Input Component
            </Typography>

            <Typography variant='body2' color='text.secondary' paragraph>
              OTP Input với auto-submit khi nhập đủ số và responsive design
            </Typography>

            {/* OTP Variant Controls */}
            <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                size='small'
                variant={otpVariant === 'grouped' ? 'contained' : 'outlined'}
                onClick={() => setOtpVariant('grouped')}
              >
                Grouped Inputs
              </Button>
              <Button
                size='small'
                variant={otpVariant === 'single' ? 'contained' : 'outlined'}
                onClick={() => setOtpVariant('single')}
              >
                Single Input (Mobile)
              </Button>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* OTP Input - 6 digits */}
            <Box sx={{ mb: 4 }}>
              <Typography variant='h6' gutterBottom>
                6-digit OTP (SMS Verification)
              </Typography>
              <OTPInput
                length={6}
                value={otpValue}
                onChange={setOtpValue}
                onComplete={(value) => {
                  console.log('6-digit OTP completed:', value)
                  setOtpCompleted(true)
                }}
                label='Mã xác thực SMS'
                helperText={`Đã nhập ${otpValue.length}/6 số`}
                autoSubmit
                mobileVariant={otpVariant}
                sx={{ mb: 2 }}
              />

              {otpCompleted && <Alert severity='success'>✅ OTP hoàn thành: {otpValue}</Alert>}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* OTP Input - 4 digits with separator */}
            <Box sx={{ mb: 4 }}>
              <Typography variant='h6' gutterBottom>
                4-digit PIN với separator
              </Typography>
              <OTPInput
                length={4}
                onComplete={(value) => console.log('4-digit PIN:', value)}
                label='Mã PIN'
                separator='-'
                autoSubmit
                submitDelay={500}
                mobileVariant={otpVariant}
                sx={{ mb: 2 }}
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* OTP Input - Error state */}
            <Box>
              <Typography variant='h6' gutterBottom>
                Error State
              </Typography>
              <OTPInput
                length={6}
                error
                helperText='Mã OTP không chính xác. Vui lòng thử lại.'
                label='Mã xác thực (Error)'
                mobileVariant={otpVariant}
              />
            </Box>
          </CardContent>
        </Card>

        {/* Features Summary */}
        <Card>
          <CardContent>
            <Typography variant='h5' gutterBottom>
              ✨ Features
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant='h6' gutterBottom>
                  Stepper Features:
                </Typography>
                <Typography variant='body2' component='div'>
                  • 📱 Auto-responsive (horizontal ↔ vertical)
                  <br />
                  • 🎯 Mobile-optimized spacing và typography
                  <br />
                  • ✅ Support for error và completed states
                  <br />
                  • 🔄 Optional steps và non-linear navigation
                  <br />• 📝 Content display in steps
                </Typography>
              </Box>

              <Box>
                <Typography variant='h6' gutterBottom>
                  OTP Input Features:
                </Typography>
                <Typography variant='body2' component='div'>
                  • 🚀 Auto-submit khi hoàn thành
                  <br />
                  • 📋 Paste support với validation
                  <br />
                  • ⌨️ Smart keyboard navigation (arrows, backspace)
                  <br />
                  • 📱 Mobile: Single input hoặc grouped inputs
                  <br />
                  • 🎨 Customizable separators
                  <br />
                  • ❌ Error states và validation
                  <br />
                  • 🔢 Configurable length (4, 6, 8 digits)
                  <br />• ⚡ Touch-optimized for mobile webview
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Advanced Features Demo */}
        <AdvancedFeaturesDemo />
      </Stack>
    </Container>
  )
}
