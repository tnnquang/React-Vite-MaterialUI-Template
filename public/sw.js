const CACHE_NAME = 'hddt-cache-v1'
const API_CACHE_NAME = 'hddt-api-cache-v1'
const RUNTIME_CACHE_NAME = 'hddt-runtime-cache-v1'
const PAGES_CACHE_NAME = 'hddt-pages-cache-v1'
const BACKGROUND_SYNC_TAG = 'background-sync'
const NOTIFICATION_TAG = 'app-notification'

// App version - được cập nhật tự động khi build
const APP_VERSION = '%VERSION%'

// Background tasks queue
const backgroundTasks = []

// Static assets to cache
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/offline.html' // Offline fallback page
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker, version:', APP_VERSION)

  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching static assets')
        return cache.addAll(STATIC_ASSETS.filter((url) => url !== '/offline.html')) // Cache offline.html separately
      })
      .then(() => {
        // Cache offline fallback page
        return caches.open(RUNTIME_CACHE_NAME)
      })
      .then((runtimeCache) => {
        // Create offline fallback HTML
        const offlineHTML = `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Offline - Hóa Đơn Điện Tử</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 20px;
        }
        .container {
            max-width: 400px;
            background: rgba(255, 255, 255, 0.1);
            padding: 2rem;
            border-radius: 12px;
            backdrop-filter: blur(10px);
        }
        h1 { margin-bottom: 1rem; }
        p { margin-bottom: 1.5rem; opacity: 0.9; }
        button {
            background: rgba(255, 255, 255, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 12px 24px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
            margin: 0.5rem;
            transition: all 0.3s ease;
        }
        button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-1px);
        }
        .offline-icon {
            width: 64px;
            height: 64px;
            margin-bottom: 1rem;
            opacity: 0.8;
        }
    </style>
</head>
<body>
    <div class="container">
        <svg class="offline-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.64 7c-.45-.34-4.93-4-11.64-4-1.5 0-2.89.19-4.15.48L18.18 13.8 23.64 7zm-6.6 8.22L3.27 1.44 2 2.72l2.05 2.06C1.91 5.76.59 6.82.36 7l11.63 14.49.01.01.01-.01L16.17 16l1.92 1.92 1.27-1.27-1.32-1.43z"/>
        </svg>
        <h1>Bạn đang offline</h1>
        <p>Không thể kết nối internet. Vui lòng kiểm tra kết nối mạng và thử lại.</p>
        <button onclick="window.history.back()">← Quay lại</button>
        <button onclick="window.location.reload()">🔄 Thử lại</button>
        <button onclick="window.location.href='/'">🏠 Về trang chủ</button>
    </div>

    <script>
        // Auto-retry when online
        window.addEventListener('online', () => {
            console.log('Back online, reloading...')
            window.location.reload()
        })

        // Check if we can navigate back
        if (window.history.length <= 1) {
            document.querySelector('button[onclick*="history.back"]').style.display = 'none'
        }
    </script>
</body>
</html>`

        return runtimeCache.put(
          '/offline.html',
          new Response(offlineHTML, {
            headers: { 'Content-Type': 'text/html' }
          })
        )
      })
      .then(() => {
        // Force activation
        return self.skipWaiting()
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker, version:', APP_VERSION)

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // Delete old caches
            if (
              cacheName !== CACHE_NAME &&
              cacheName !== API_CACHE_NAME &&
              cacheName !== RUNTIME_CACHE_NAME &&
              cacheName !== PAGES_CACHE_NAME
            ) {
              console.log('[SW] Deleting old cache:', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        // Take control of all clients
        return self.clients.claim()
      })
  )
})

// Fetch event - handle network requests
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip external requests
  if (url.origin !== self.location.origin) {
    return
  }

  // Handle API requests
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(handleApiRequest(request))
    return
  }

  // Handle navigation requests (HTML pages)
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request))
    return
  }

  // Handle static assets
  event.respondWith(handleStaticAssetRequest(request))
})

// Handle API requests - Network First strategy
async function handleApiRequest(request) {
  const cache = await caches.open(API_CACHE_NAME)

  try {
    // Try network first
    const networkResponse = await fetch(request)

    // Cache successful responses
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone())
    }

    return networkResponse
  } catch (error) {
    console.log('[SW] Network failed, trying cache for API request')

    // Fallback to cache
    const cachedResponse = await cache.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    // Return offline response
    return new Response(
      JSON.stringify({
        error: 'Offline',
        message: 'No network connection and no cached data available'
      }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
}

// Handle navigation requests - Network First with offline fallback
async function handleNavigationRequest(request) {
  const pagesCache = await caches.open(PAGES_CACHE_NAME)
  const runtimeCache = await caches.open(RUNTIME_CACHE_NAME)
  const mainCache = await caches.open(CACHE_NAME)

  try {
    console.log('[SW] Trying network for navigation:', request.url)

    // Try network first for navigation
    const networkResponse = await fetch(request, {
      timeout: 3000 // 3 second timeout
    })

    if (networkResponse.ok) {
      console.log('[SW] Network success, caching page:', request.url)

      // Cache the successful navigation response
      pagesCache.put(request, networkResponse.clone())

      return networkResponse
    }

    throw new Error('Network response not ok')
  } catch (error) {
    console.log('[SW] Network failed for navigation, trying cache fallbacks:', error.message)

    // Try to get the specific page from cache first
    let cachedResponse = await pagesCache.match(request)
    if (cachedResponse) {
      console.log('[SW] Found cached page:', request.url)
      return cachedResponse
    }

    // Try to get from main cache (for root page)
    cachedResponse = await mainCache.match(request)
    if (cachedResponse) {
      console.log('[SW] Found page in main cache:', request.url)
      return cachedResponse
    }

    // If it's the root path, try to serve index.html
    if (request.url.endsWith('/') || !request.url.includes('.')) {
      cachedResponse = await mainCache.match('/index.html')
      if (cachedResponse) {
        console.log('[SW] Serving index.html for SPA route:', request.url)
        return cachedResponse
      }

      // Try different variations
      cachedResponse = await mainCache.match('/')
      if (cachedResponse) {
        console.log('[SW] Serving root for SPA route:', request.url)
        return cachedResponse
      }
    }

    // Last resort: serve offline page
    console.log('[SW] Serving offline page for:', request.url)
    cachedResponse = await runtimeCache.match('/offline.html')
    if (cachedResponse) {
      return cachedResponse
    }

    // Absolute fallback - create basic offline response
    return new Response(
      `
      <!DOCTYPE html>
      <html>
        <head><title>Offline</title></head>
        <body>
          <h1>Bạn đang offline</h1>
          <p>Không thể tải trang này. Vui lòng kiểm tra kết nối mạng.</p>
          <button onclick="window.history.back()">Quay lại</button>
          <button onclick="window.location.reload()">Thử lại</button>
        </body>
      </html>
    `,
      {
        headers: { 'Content-Type': 'text/html' },
        status: 503
      }
    )
  }
}

// Handle static assets - Cache First strategy with better caching
async function handleStaticAssetRequest(request) {
  const cache = await caches.open(RUNTIME_CACHE_NAME)
  const url = new URL(request.url)

  // Try cache first
  const cachedResponse = await cache.match(request)
  if (cachedResponse) {
    console.log('[SW] Serving from cache:', request.url)
    return cachedResponse
  }

  try {
    console.log('[SW] Fetching from network:', request.url)

    // Try network
    const networkResponse = await fetch(request)

    if (networkResponse.ok) {
      // Cache successful responses
      console.log('[SW] Caching asset:', request.url)

      // Clone response before caching
      const responseToCache = networkResponse.clone()

      // Cache based on file type
      if (
        url.pathname.endsWith('.js') ||
        url.pathname.endsWith('.css') ||
        url.pathname.endsWith('.woff2') ||
        url.pathname.endsWith('.woff') ||
        url.pathname.endsWith('.png') ||
        url.pathname.endsWith('.jpg') ||
        url.pathname.endsWith('.jpeg') ||
        url.pathname.endsWith('.svg') ||
        url.pathname.endsWith('.ico')
      ) {
        cache.put(request, responseToCache)
      }
    }

    return networkResponse
  } catch (error) {
    console.log('[SW] Failed to fetch static asset:', request.url, error.message)

    // For images, return a placeholder
    if (
      url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.jpg') ||
      url.pathname.endsWith('.jpeg') ||
      url.pathname.endsWith('.svg')
    ) {
      return new Response(
        '<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f0f0f0"/><text x="100" y="100" text-anchor="middle" dy="0.3em" font-family="Arial" font-size="14" fill="#999">Offline</text></svg>',
        {
          headers: { 'Content-Type': 'image/svg+xml' },
          status: 503
        }
      )
    }

    // Return offline fallback
    return new Response('Offline - Asset unavailable', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    })
  }
}

// Handle version updates
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('[SW] Received skip waiting message')
    self.skipWaiting()
  }

  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: APP_VERSION })
  }

  // Handle background task registration
  if (event.data && event.data.type === 'REGISTER_BACKGROUND_TASK') {
    const { taskId, payload, endpoint } = event.data
    backgroundTasks.push({ taskId, payload, endpoint, timestamp: Date.now() })

    // Try to sync immediately if online
    if (navigator.onLine) {
      processBackgroundTasks()
    } else {
      // Register for background sync when online
      self.registration.sync.register(BACKGROUND_SYNC_TAG).catch(console.error)
    }
  }
})

// Push notification handler
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification received')

  if (!event.data) {
    return
  }

  try {
    const data = event.data.json()
    const options = {
      body: data.body || 'Bạn có thông báo mới',
      icon: data.icon || '/pwa-192x192.svg',
      badge: data.badge || '/pwa-192x192.svg',
      image: data.image,
      tag: data.tag || NOTIFICATION_TAG,
      renotify: true,
      requireInteraction: data.requireInteraction || false,
      actions: data.actions || [
        {
          action: 'view',
          title: 'Xem chi tiết',
          icon: '/pwa-192x192.svg'
        },
        {
          action: 'close',
          title: 'Đóng',
          icon: '/pwa-192x192.svg'
        }
      ],
      data: {
        url: data.url || '/',
        timestamp: Date.now(),
        ...data.data
      }
    }

    event.waitUntil(self.registration.showNotification(data.title || 'Thông báo', options))
  } catch (error) {
    console.error('[SW] Error handling push notification:', error)
  }
})

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event.notification.tag)

  event.notification.close()

  if (event.action === 'close') {
    return
  }

  const urlToOpen = event.notification.data?.url || '/'

  event.waitUntil(
    clients
      .matchAll({
        type: 'window',
        includeUncontrolled: true
      })
      .then((clientList) => {
        // Try to focus existing window
        for (const client of clientList) {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus()
          }
        }

        // Open new window if none exists
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen)
        }
      })
  )
})

// Background sync handler
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag)

  if (event.tag === BACKGROUND_SYNC_TAG) {
    event.waitUntil(processBackgroundTasks())
  }
})

// Process background tasks
async function processBackgroundTasks() {
  console.log('[SW] Processing background tasks, queue length:', backgroundTasks.length)

  const tasksToProcess = [...backgroundTasks]
  backgroundTasks.length = 0 // Clear the queue

  for (const task of tasksToProcess) {
    try {
      const response = await fetch(task.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(task.payload)
      })

      if (response.ok) {
        console.log('[SW] Background task completed:', task.taskId)

        // Notify the main thread about completion
        const clients = await self.clients.matchAll()
        clients.forEach((client) => {
          client.postMessage({
            type: 'BACKGROUND_TASK_COMPLETED',
            taskId: task.taskId,
            result: 'success'
          })
        })
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (error) {
      console.error('[SW] Background task failed:', task.taskId, error)

      // Re-queue failed tasks (max 3 retries)
      if (!task.retries || task.retries < 3) {
        backgroundTasks.push({
          ...task,
          retries: (task.retries || 0) + 1
        })
      } else {
        // Notify failure after max retries
        const clients = await self.clients.matchAll()
        clients.forEach((client) => {
          client.postMessage({
            type: 'BACKGROUND_TASK_FAILED',
            taskId: task.taskId,
            error: error.message
          })
        })
      }
    }
  }
}

// Broadcast update to clients when new version is available
self.addEventListener('controllerchange', () => {
  console.log('[SW] Controller changed, broadcasting update')

  self.clients.matchAll().then((clients) => {
    clients.forEach((client) => {
      client.postMessage({
        type: 'SW_UPDATED',
        version: APP_VERSION
      })
    })
  })
})
