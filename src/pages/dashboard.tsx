import { useLoaderData } from 'react-router-dom'

import { Box, Card, CardContent, Typography } from '@/components/mui'

export function DashboardPage() {
  const data = useLoaderData() as {
    dashboardData: {
      stats: {
        totalUsers: number
        totalOrders: number
        revenue: number
      }
    }
  }

  return (
    <Box>
      <Typography variant='h4' component='h1' gutterBottom>
        Dashboard
      </Typography>

      <Box display='flex' flexWrap='wrap' gap={3}>
        <Card sx={{ minWidth: 275, flex: '1 1 300px' }}>
          <CardContent>
            <Typography variant='h6' component='h2'>
              Tổng người dùng
            </Typography>
            <Typography variant='h4' color='primary'>
              {data.dashboardData.stats.totalUsers.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ minWidth: 275, flex: '1 1 300px' }}>
          <CardContent>
            <Typography variant='h6' component='h2'>
              Tổng đơn hàng
            </Typography>
            <Typography variant='h4' color='primary'>
              {data.dashboardData.stats.totalOrders.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ minWidth: 275, flex: '1 1 300px' }}>
          <CardContent>
            <Typography variant='h6' component='h2'>
              Doanh thu
            </Typography>
            <Typography variant='h4' color='primary'>
              {data.dashboardData.stats.revenue.toLocaleString()} VND
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
