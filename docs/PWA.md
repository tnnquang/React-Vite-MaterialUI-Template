# PWA (Progressive Web App) Setup

## Tổng quan

Dự án này đã được cấu hình để hoạt động như một Progressive Web App (PWA) với các tính năng:

- **Service Worker** với caching strategies
- **App Manifest** cho installable app
- **Version Management** tự động phát hiện và thông báo updates
- **Chunk Load Error Handling** xử lý lỗi khi deploy version mới
- **Offline Support** basic caching cho static assets

## Cấu trúc PWA

### Service Worker (`public/sw.js`)

- Custom service worker với version management
- Cache strategies cho different asset types
- Update detection và notification
- Chunk load error recovery

### PWA Hook (`src/hooks/use-pwa-update.ts`)

- React hook quản lý PWA lifecycle
- Version checking và update management
- Error handling cho chunk load failures
- Automatic update detection

### PWA Context (`src/context/pwa-context.tsx`)

- React context để share PWA state
- Global access to PWA functionality

### Update Prompt (`src/components/pwa-update-prompt/`)

- UI component hiển thị update notifications
- User-friendly update và dismiss actions

## Cách sử dụng

### 1. Development

```bash
# Chạy dev server bình thường
yarn dev
```

### 2. Build và Test PWA

```bash
# Build app
yarn build

# Serve built app để test PWA
yarn preview

# Hoặc dùng script tự động
bash scripts/test-pwa.sh
```

### 3. Tạo PWA Icons

```bash
# Generate PNG icons từ SVG (cần ImageMagick)
bash scripts/generate-icons.sh

# Hoặc tự tạo PNG files từ SVG files trong public/
```

## Testing PWA Features

### 1. Install PWA

1. Build và serve app (`yarn build && yarn preview`)
2. Mở http://localhost:4173 trong browser
3. Browser sẽ hiển thị option "Install app" hoặc "Add to Home Screen"

### 2. Test Update Detection

1. Build và serve app lần đầu
2. Install PWA
3. Thay đổi code và build lại
4. Refresh browser hoặc reopen PWA
5. App sẽ tự động detect update và hiển thị notification

### 3. Test Chunk Load Error Recovery

1. Vào PWA Test Page: `/pwa-test`
2. Click "Simulate Chunk Error"
3. App sẽ detect error và hiển thị update prompt

## Integration trong App

### App.tsx

```tsx
import { AppLayout } from './components'
import { AppProviders } from './context'

function App() {
  return (
    <AppProviders>
      <AppLayout>{/* Your app content */}</AppLayout>
    </AppProviders>
  )
}
```

### Sử dụng PWA trong components

```tsx
import { usePWA } from './hooks'

function MyComponent() {
  const { updateAvailable, updateApp, checkForUpdates } = usePWA()

  // Use PWA functionality
}
```

## Cấu hình

### Vite Config (`vite.config.ts`)

- PWA plugin configuration
- Workbox strategies
- App manifest settings

### Service Worker (`public/sw.js`)

- Cache names và versions
- Network strategies
- Update logic

## Production Deployment

1. **Build**: `yarn build`
2. **Serve**: Deploy `dist/` folder to web server
3. **HTTPS**: PWA requires HTTPS in production
4. **Headers**: Ensure proper cache headers for service worker

## Troubleshooting

### Service Worker không update

- Check browser DevTools > Application > Service Workers
- Force update hoặc unregister old SW
- Ensure SW file cache headers cho phép updates

### PWA không install được

- Kiểm tra manifest.json có đầy đủ required fields
- App phải serve qua HTTPS (except localhost)
- Icons phải accessible

### Update detection không hoạt động

- Check service worker registration
- Verify version checking logic
- Browser DevTools > Console cho error messages

## Browser Support

- **Chrome/Edge**: Full support
- **Firefox**: Most features (limited install experience)
- **Safari**: Basic PWA features
- **Mobile browsers**: Good support cho install và caching
