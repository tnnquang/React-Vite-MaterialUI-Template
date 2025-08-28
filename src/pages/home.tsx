import { useLoaderData } from 'react-router-dom'

import { Box, Typography } from '@/components/mui'

export function HomePage() {
  const data = useLoaderData() as { message: string }

  return (
    <Box>
      <Typography variant='h4' component='h1' gutterBottom>
        Trang Chủ
      </Typography>
      <Typography variant='body1'>{data.message}</Typography>
    </Box>
  )
}
