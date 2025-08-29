import { Outlet } from 'react-router-dom'

import { AppBar, Box, Container, Toolbar, Typography } from '@/components/mui'

export function RootLayout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position='static'>
        <Toolbar>
          <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
            Hóa Đơn Điện Tử
          </Typography>
        </Toolbar>
      </AppBar>

      <Container component='main' sx={{ flexGrow: 1, py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  )
}
