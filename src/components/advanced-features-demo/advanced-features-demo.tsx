import { useState } from 'react'

import { Box, Button, Card, CardContent, Chip, Divider, Stack, TextField, Typography } from '../../components/mui'
import {
  usePushNotifications,
  useServiceWorkerMessages,
  useWebWorker,
  WORKER_TASK_TYPES,
  type WorkerTask
} from '../../hooks'

export function AdvancedFeaturesDemo() {
  // Web Worker state
  const webWorker = useWebWorker({
    enableLogging: true,
    maxConcurrentTasks: 3
  })

  // Push Notifications state
  const pushNotifications = usePushNotifications()
  const swMessages = useServiceWorkerMessages()

  // Demo state
  const [calculationInput, setCalculationInput] = useState('10')
  const [dataSize, setDataSize] = useState('1000')
  const [notificationTitle, setNotificationTitle] = useState('Test Notification')
  const [notificationBody, setNotificationBody] = useState('This is a test notification')

  // Demo: Heavy Calculation
  const runCalculationTask = async () => {
    try {
      const result = await webWorker.runTask(WORKER_TASK_TYPES.CALCULATION, {
        type: 'prime',
        data: { max: parseInt(calculationInput) }
      })
      console.log('Prime calculation result:', result)
    } catch (error) {
      console.error('Calculation failed:', error)
    }
  }

  // Demo: Large Data Processing
  const runDataProcessingTask = async () => {
    try {
      // Generate large dataset
      const size = parseInt(dataSize)
      const largeData = Array.from({ length: size }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        value: Math.random() * 100,
        category: ['A', 'B', 'C'][Math.floor(Math.random() * 3)]
      }))

      const result = await webWorker.runTask(WORKER_TASK_TYPES.DATA_PROCESSING, {
        data: largeData,
        operations: [
          { type: 'filter', fn: (item: any) => item.value > 50 },
          { type: 'sort', fn: (a: any, b: any) => b.value - a.value },
          { type: 'group', key: 'category' }
        ]
      })
      console.log('Data processing result:', result)
    } catch (error) {
      console.error('Data processing failed:', error)
    }
  }

  // Demo: File Export
  const runExportTask = async () => {
    try {
      const sampleData = [
        { name: 'John Doe', age: 30, city: 'New York' },
        { name: 'Jane Smith', age: 25, city: 'Los Angeles' },
        { name: 'Bob Johnson', age: 35, city: 'Chicago' }
      ]

      const result = await webWorker.runTask(WORKER_TASK_TYPES.EXPORT_DATA, {
        data: sampleData,
        format: 'csv',
        options: { includeHeaders: true }
      })

      // Download the result
      const blob = new Blob([result], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'export.csv'
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Export failed:', error)
    }
  }

  // Demo: Request notification permission
  const handleRequestPermission = async () => {
    const permission = await pushNotifications.requestPermission()
    console.log('Notification permission:', permission)
  }

  // Demo: Show local notification
  const handleShowNotification = async () => {
    try {
      await pushNotifications.showNotification({
        title: notificationTitle,
        body: notificationBody,
        icon: '/pwa-192x192.svg',
        tag: 'demo-notification',
        actions: [
          { action: 'view', title: 'View' },
          { action: 'dismiss', title: 'Dismiss' }
        ]
      })
    } catch (error) {
      console.error('Failed to show notification:', error)
    }
  }

  // Demo: Register background task
  const handleRegisterBackgroundTask = async () => {
    try {
      await pushNotifications.registerBackgroundTask({
        taskId: `bg-task-${Date.now()}`,
        payload: {
          action: 'process-data',
          data: 'sample data for background processing'
        },
        endpoint: '/api/background-process' // This would be your actual API endpoint
      })
      console.log('Background task registered')
    } catch (error) {
      console.error('Failed to register background task:', error)
    }
  }

  const getStatusColor = (status: WorkerTask['status']) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'failed':
        return 'error'
      case 'processing':
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h4' gutterBottom>
        Advanced Features Demo
      </Typography>

      <Stack spacing={3}>
        {/* Web Worker Demo */}
        <Card>
          <CardContent>
            <Typography variant='h6' gutterBottom>
              Web Worker Tasks
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant='subtitle2'>Heavy Calculation (Prime Numbers)</Typography>
                <Stack direction='row' spacing={1} alignItems='center'>
                  <TextField
                    size='small'
                    label='Max Number'
                    value={calculationInput}
                    onChange={(e) => setCalculationInput(e.target.value)}
                    type='number'
                  />
                  <Button variant='contained' onClick={runCalculationTask} disabled={!webWorker.isReady}>
                    Calculate
                  </Button>
                </Stack>
              </Box>

              <Box>
                <Typography variant='subtitle2'>Large Data Processing</Typography>
                <Stack direction='row' spacing={1} alignItems='center'>
                  <TextField
                    size='small'
                    label='Data Size'
                    value={dataSize}
                    onChange={(e) => setDataSize(e.target.value)}
                    type='number'
                  />
                  <Button variant='contained' onClick={runDataProcessingTask} disabled={!webWorker.isReady}>
                    Process
                  </Button>
                </Stack>
              </Box>

              <Button variant='contained' onClick={runExportTask} disabled={!webWorker.isReady}>
                Export CSV
              </Button>

              <Button variant='outlined' onClick={webWorker.clearCompletedTasks}>
                Clear Completed Tasks
              </Button>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography variant='subtitle2' gutterBottom>
              Worker Status: {webWorker.isSupported ? (webWorker.isReady ? 'Ready' : 'Not Ready') : 'Not Supported'}
            </Typography>

            {webWorker.tasks.length > 0 && (
              <>
                <Typography variant='subtitle2' gutterBottom>
                  Tasks ({webWorker.tasks.length})
                </Typography>
                <Stack spacing={1}>
                  {webWorker.tasks.slice(-5).map((task: WorkerTask) => (
                    <Box key={task.id} sx={{ p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}>
                      <Stack direction='row' justifyContent='space-between' alignItems='center'>
                        <Typography variant='body2'>{task.type}</Typography>
                        <Chip label={task.status} color={getStatusColor(task.status)} />
                      </Stack>
                      {task.status === 'processing' && task.progress !== undefined && (
                        <Box sx={{ mt: 1, height: 4, bgcolor: 'grey.200', borderRadius: 1 }}>
                          <Box
                            sx={{
                              height: '100%',
                              bgcolor: 'primary.main',
                              borderRadius: 1,
                              width: `${task.progress}%`,
                              transition: 'width 0.3s ease'
                            }}
                          />
                        </Box>
                      )}
                    </Box>
                  ))}
                </Stack>
              </>
            )}
          </CardContent>
        </Card>

        {/* Push Notifications Demo */}
        <Card>
          <CardContent>
            <Typography variant='h6' gutterBottom>
              Push Notifications & Background Sync
            </Typography>

            <Stack spacing={2}>
              <Box>
                <Typography variant='subtitle2' gutterBottom>
                  Notification Status
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  Supported: {pushNotifications.isSupported ? 'Yes' : 'No'}
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  Permission: {pushNotifications.permission}
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  Subscribed: {pushNotifications.subscription ? 'Yes' : 'No'}
                </Typography>
              </Box>

              {pushNotifications.permission !== 'granted' && (
                <Button variant='contained' onClick={handleRequestPermission} disabled={!pushNotifications.isSupported}>
                  Request Permission
                </Button>
              )}

              <TextField
                size='small'
                label='Notification Title'
                value={notificationTitle}
                onChange={(e) => setNotificationTitle(e.target.value)}
              />

              <TextField
                size='small'
                label='Notification Body'
                value={notificationBody}
                onChange={(e) => setNotificationBody(e.target.value)}
                multiline
                rows={2}
              />

              <Button
                variant='contained'
                onClick={handleShowNotification}
                disabled={pushNotifications.permission !== 'granted'}
              >
                Show Notification
              </Button>

              <Button
                variant='outlined'
                onClick={handleRegisterBackgroundTask}
                disabled={!pushNotifications.isSupported}
              >
                Register Background Task
              </Button>
            </Stack>

            <Divider sx={{ my: 2 }} />

            {swMessages.messages.length > 0 && (
              <>
                <Typography variant='subtitle2' gutterBottom>
                  Service Worker Messages
                </Typography>
                <Box
                  sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1, maxHeight: 200, overflow: 'auto' }}
                >
                  {swMessages.messages.slice(-5).map((message: any, index: number) => (
                    <Typography key={index} variant='body2' sx={{ mb: 1 }}>
                      {message.type}: {JSON.stringify(message, null, 2)}
                    </Typography>
                  ))}
                </Box>
                <Button variant='text' onClick={swMessages.clearMessages} sx={{ mt: 1 }}>
                  Clear Messages
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </Stack>
    </Box>
  )
}
