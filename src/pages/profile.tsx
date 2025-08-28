import { useLoaderData } from 'react-router-dom'

import { Avatar, Box, Card, CardContent, Typography } from '@/components/mui'

export function ProfilePage() {
  const data = useLoaderData() as {
    user: {
      id: string
      name: string
      email: string
    }
  }

  return (
    <Box>
      <Typography variant='h4' component='h1' gutterBottom>
        Hồ Sơ Cá Nhân
      </Typography>

      <Card sx={{ maxWidth: 600 }}>
        <CardContent>
          <Box display='flex' alignItems='center' gap={2} mb={3}>
            <Avatar sx={{ width: 80, height: 80 }}>{data.user.name.charAt(0).toUpperCase()}</Avatar>
            <Box>
              <Typography variant='h5' component='h2'>
                {data.user.name}
              </Typography>
              <Typography variant='body1' color='text.secondary'>
                {data.user.email}
              </Typography>
            </Box>
          </Box>

          <Typography variant='h6' gutterBottom>
            Thông tin chi tiết
          </Typography>
          <Typography variant='body1'>ID: {data.user.id}</Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
