import { Button, Card, CardContent, Stack, Typography } from '@/components/mui'

import { usePWA } from '../hooks'

export function PWATestPage() {
  const { updateAvailable, appVersion, checkForUpdates, updateApp } = usePWA()

  return (
    <Stack spacing={3} sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant='h4' component='h1'>
        PWA Test Page
      </Typography>

      <Card>
        <CardContent>
          <Typography variant='h6' gutterBottom>
            App Status
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Version: {appVersion || 'Unknown'}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Update Available: {updateAvailable ? 'Yes' : 'No'}
          </Typography>
        </CardContent>
      </Card>

      <Stack direction='row' spacing={2}>
        <Button variant='contained' onClick={checkForUpdates}>
          Check for Updates
        </Button>
        {updateAvailable && (
          <Button variant='outlined' color='secondary' onClick={updateApp}>
            Update Now
          </Button>
        )}
      </Stack>

      <Card>
        <CardContent>
          <Typography variant='h6' gutterBottom>
            Test Instructions
          </Typography>
          <Typography variant='body2' component='div'>
            <ol>
              <li>
                Build the app: <code>yarn build</code>
              </li>
              <li>
                Serve it: <code>yarn preview</code>
              </li>
              <li>Open in browser and install as PWA</li>
              <li>Make changes to the code and rebuild</li>
              <li>The app should detect updates automatically</li>
            </ol>
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant='h6' gutterBottom>
            Chunk Load Error Test
          </Typography>
          <Typography variant='body2' gutterBottom>
            Simulate a chunk load error (version mismatch):
          </Typography>
          <Button
            variant='outlined'
            color='warning'
            onClick={() => {
              // Simulate chunk load error
              window.dispatchEvent(
                new ErrorEvent('error', {
                  error: new Error('Loading chunk 123 failed.'),
                  message: 'Loading chunk 123 failed.'
                })
              )
            }}
          >
            Simulate Chunk Error
          </Button>
        </CardContent>
      </Card>
    </Stack>
  )
}
