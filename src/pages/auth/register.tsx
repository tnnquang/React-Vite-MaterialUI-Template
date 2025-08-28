import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { Alert, Box, Button, Card, CardContent, TextField, Typography } from '@/components/mui'

import { useAppDispatch, useAppSelector } from '../../lib/redux'
import { registerStart } from '../../lib/redux/actions/auth-actions'

export function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isLoading, error } = useAppSelector((state) => state.auth)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(registerStart({ email, password, name }))
  }

  return (
    <Box display='flex' justifyContent='center' alignItems='center' minHeight='60vh'>
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent>
          <Typography variant='h5' component='h1' gutterBottom align='center'>
            Đăng Ký
          </Typography>

          {error && (
            <Alert severity='error' sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component='form' onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label='Họ và tên'
              value={name}
              onChange={(e) => setName(e.target.value)}
              margin='normal'
              required
            />
            <TextField
              fullWidth
              label='Email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin='normal'
              required
            />
            <TextField
              fullWidth
              label='Mật khẩu'
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin='normal'
              required
            />
            <Button type='submit' fullWidth variant='contained' sx={{ mt: 3, mb: 2 }} disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : 'Đăng Ký'}
            </Button>
            <Button fullWidth variant='text' onClick={() => navigate('/auth/login')}>
              Đã có tài khoản? Đăng nhập
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
