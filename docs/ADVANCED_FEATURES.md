# Advanced Features Documentation

This document covers the advanced features implemented in the React Vite MaterialUI Template, including Web Workers, Push Notifications, Background Sync, and Dynamic Theme Management.

## 🚀 Features Overview

### 1. Dynamic Theme Management

- **Auto System Detection**: Automatically detects user's system theme preference
- **No Flash Prevention**: Advanced script to prevent theme flash on page load
- **Dynamic Theme Color**: PWA theme color updates automatically based on current theme
- **Persistent Storage**: Theme preference is saved in localStorage

### 2. Web Workers for Heavy Processing

- **Multi-threaded Processing**: Execute CPU-intensive tasks without blocking UI
- **Task Queue Management**: Handle multiple concurrent tasks with priority
- **Progress Tracking**: Real-time progress updates for long-running tasks
- **Error Handling**: Robust error handling with retry mechanisms

### 3. Push Notifications & Background Sync

- **Local Notifications**: Show notifications even when app is not active
- **Background Tasks**: Process tasks when app is closed or minimized
- **Service Worker Integration**: Deep integration with PWA service worker
- **Offline Support**: Background sync works even when offline

## 📁 File Structure

```
src/
├── hooks/
│   ├── use-web-worker.ts          # Web Worker management hook
│   ├── use-push-notifications.ts  # Push notifications and background sync
│   └── index.ts                   # Export all hooks
├── components/
│   └── advanced-features-demo/
│       └── advanced-features-demo.tsx  # Demo component
└── public/
    ├── worker.js                  # Web Worker implementation
    └── sw.js                      # Enhanced Service Worker
```

## 🎯 Usage Examples

### Web Worker Hook

```typescript
import { useWebWorker, WORKER_TASK_TYPES } from './hooks'

function MyComponent() {
  const webWorker = useWebWorker({
    enableLogging: true,
    maxConcurrentTasks: 3
  })

  const processLargeData = async () => {
    try {
      const result = await webWorker.runTask(WORKER_TASK_TYPES.DATA_PROCESSING, {
        data: largeDataset,
        operations: [
          { type: 'filter', fn: (item) => item.value > 50 },
          { type: 'sort', fn: (a, b) => b.value - a.value }
        ]
      })
      console.log('Processed data:', result)
    } catch (error) {
      console.error('Processing failed:', error)
    }
  }

  return (
    <div>
      <button onClick={processLargeData} disabled={!webWorker.isReady}>
        Process Data
      </button>
      <p>Worker Status: {webWorker.isReady ? 'Ready' : 'Loading'}</p>
    </div>
  )
}
```

### Push Notifications Hook

```typescript
import { usePushNotifications } from './hooks'

function NotificationComponent() {
  const notifications = usePushNotifications()

  const requestPermission = async () => {
    const permission = await notifications.requestPermission()
    console.log('Permission:', permission)
  }

  const showNotification = async () => {
    await notifications.showNotification({
      title: 'Important Update',
      body: 'Your task has been completed!',
      icon: '/icon-192x192.png',
      actions: [
        { action: 'view', title: 'View Details' },
        { action: 'dismiss', title: 'Dismiss' }
      ]
    })
  }

  const registerBackgroundTask = async () => {
    await notifications.registerBackgroundTask({
      taskId: 'data-sync-' + Date.now(),
      payload: { action: 'sync-data', userId: 123 },
      endpoint: '/api/background-sync'
    })
  }

  return (
    <div>
      <p>Permission: {notifications.permission}</p>
      <button onClick={requestPermission}>Request Permission</button>
      <button onClick={showNotification}>Show Notification</button>
      <button onClick={registerBackgroundTask}>Sync in Background</button>
    </div>
  )
}
```

## 🔧 Configuration

### Environment Variables

The template now supports environment-specific configurations:

```bash
# .env.dev
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_NAME=My App (Development)
VITE_ENABLE_ANALYTICS=false

# .env.uat
VITE_API_BASE_URL=https://uat-api.example.com
VITE_APP_NAME=My App (UAT)
VITE_ENABLE_ANALYTICS=true

# .env.prod
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=My App
VITE_ENABLE_ANALYTICS=true
```

### Build Commands

```bash
# Development build (with sourcemaps, unminified)
yarn build:dev

# UAT build (minified, with sourcemaps)
yarn build:uat

# Production build (minified, no sourcemaps, optimized)
yarn build:prod
```

## 🌟 Advanced Features

### 1. Intelligent Preloading

The template now automatically handles critical resource preloading:

- **Vendor Chunks**: React, Router, and other vendor libraries are preloaded
- **Critical CSS**: Essential styles are inlined for faster rendering
- **Dynamic Imports**: Components are lazy-loaded based on routes

### 2. Service Worker Enhancements

Enhanced service worker features:

```javascript
// Register background task
navigator.serviceWorker.ready.then((registration) => {
  registration.active.postMessage({
    type: 'REGISTER_BACKGROUND_TASK',
    taskId: 'my-task',
    payload: { data: 'to-process' },
    endpoint: '/api/process'
  })
})

// Listen for completion
navigator.serviceWorker.addEventListener('message', (event) => {
  if (event.data.type === 'BACKGROUND_TASK_COMPLETED') {
    console.log('Task completed:', event.data.taskId)
  }
})
```

### 3. Web Worker Task Types

Available task types for Web Workers:

| Task Type            | Description            | Use Case                                  |
| -------------------- | ---------------------- | ----------------------------------------- |
| `DATA_PROCESSING`    | Process large datasets | Filtering, sorting, grouping large arrays |
| `IMAGE_PROCESSING`   | Process images         | Resize, compress, apply filters           |
| `CALCULATION`        | Heavy calculations     | Prime numbers, fibonacci, statistics      |
| `FILE_PARSING`       | Parse large files      | CSV, JSON, XML parsing                    |
| `SORT_LARGE_DATASET` | Sort large arrays      | Efficient sorting of 10k+ items           |
| `SEARCH_FILTER`      | Search and filter      | Full-text search in large datasets        |
| `EXPORT_DATA`        | Export data            | Generate CSV, Excel files                 |

### 4. Theme System Integration

The theme system now includes:

- **System Theme Detection**: Automatically follows OS theme
- **Meta Tag Updates**: PWA theme-color updates dynamically
- **Flash Prevention**: Advanced script prevents theme flashing
- **Persistent Preferences**: User choices are remembered

## 🚀 Performance Optimizations

### Build Optimizations

1. **Code Splitting**: Automatic vendor and route-based splitting
2. **Tree Shaking**: Unused code is removed during build
3. **Asset Optimization**: Images and icons are optimized
4. **Compression**: Gzip compression for production builds

### Runtime Optimizations

1. **Web Worker Offloading**: CPU-intensive tasks don't block UI
2. **Background Processing**: Tasks continue even when app is closed
3. **Intelligent Caching**: Service worker caches critical resources
4. **Progressive Loading**: Resources load progressively based on priority

## 🛠️ Development Tips

### Testing Web Workers

```typescript
// Test if Web Workers are supported
if (typeof Worker !== 'undefined') {
  // Use Web Worker hook
} else {
  // Fallback to main thread processing
}
```

### Testing Push Notifications

```typescript
// Check if notifications are supported
if ('Notification' in window && 'serviceWorker' in navigator) {
  // Use push notifications
} else {
  // Fallback to in-app notifications
}
```

### Debugging Service Worker

```javascript
// In browser console
navigator.serviceWorker.getRegistrations().then((registrations) => {
  console.log('SW Registrations:', registrations)
})

// Force update service worker
navigator.serviceWorker.getRegistrations().then((registrations) => {
  registrations.forEach((registration) => registration.update())
})
```

## 📱 PWA Enhancements

### Offline Support

The app now works offline with:

- **Cached Resources**: Critical assets are cached
- **Background Sync**: Tasks queue when offline
- **Offline Fallback**: Custom offline page
- **Network Detection**: Automatic retry when back online

### Mobile Optimizations

- **Touch-Friendly**: All interactions are touch-optimized
- **Responsive Design**: Works on all screen sizes
- **Native Feel**: App behaves like a native mobile app
- **Performance**: Optimized for mobile performance

## 🔒 Security Considerations

### Service Worker Security

- **HTTPS Only**: Service workers only work over HTTPS
- **Same-Origin**: Workers are restricted to same origin
- **Content Security Policy**: CSP headers are respected

### Data Security

- **No Sensitive Data**: Avoid storing sensitive data in workers
- **Encryption**: Encrypt data before storing in cache
- **Permissions**: Request minimal permissions needed

This advanced feature set makes the template suitable for production applications that require high performance, offline support, and modern PWA capabilities.
