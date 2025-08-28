import { useNavigate } from 'react-router-dom'

import { Box, Button, Typography } from '@/components/mui'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <Box display='flex' flexDirection='column' alignItems='center' justifyContent='center' minHeight='60vh'>
      <Typography variant='h1' component='h1' gutterBottom>
        404
      </Typography>
      <Typography variant='h4' component='h2' gutterBottom>
        Trang không tìm thấy
      </Typography>
      <Typography variant='body1' sx={{ mb: 4 }}>
        Xin lỗi, trang bạn tìm kiếm không tồn tại.
      </Typography>
      <Button variant='contained' onClick={() => navigate('/')}>
        Về trang chủ
      </Button>
    </Box>
  )
}
