# Hướng dẫn Test Offline PWA

## 🎯 Mục tiêu Test

Đảm bảo ứng dụng hoạt động tốt khi offline và có thể recovery khi quay trở lại online.

## 🔧 Chuẩn bị Test

### 1. Build và Serve App

```bash
cd /d/Project/hoa-don-dien-tu
yarn build
yarn preview
```

### 2. Mở Browser

- Truy cập: http://localhost:4173
- Mở DevTools (F12)
- Chuyển sang tab **Application** > **Service Workers**
- Chuyển sang tab **Network**

## 🧪 Test Cases

### Test Case 1: Basic Offline Navigation

**Steps:**

1. ✅ Navigate tới trang chủ và một vài trang khác
2. ✅ Đảm bảo tất cả trang load thành công
3. ✅ Trong Network tab, chọn **"Offline"**
4. ✅ Refresh trang hiện tại
5. ✅ Navigate tới các trang đã visit trước đó

**Expected Results:**

- ✅ Trang hiện tại refresh thành công từ cache
- ✅ Các trang đã visit load từ cache
- ✅ Không thấy lỗi "No internet" của browser

### Test Case 2: New Page When Offline

**Steps:**

1. ✅ Đảm bảo đang ở offline mode
2. ✅ Navigate tới một route/trang chưa visit
3. ✅ Observe kết quả

**Expected Results:**

- ✅ Hiển thị offline fallback page với styling đẹp
- ✅ Có buttons "Quay lại", "Thử lại", "Về trang chủ"
- ✅ Buttons hoạt động đúng

### Test Case 3: Back/Forward Navigation

**Steps:**

1. ✅ Visit: Trang A → Trang B → Trang C (online)
2. ✅ Set offline mode
3. ✅ Sử dụng Back button: C → B → A
4. ✅ Sử dụng Forward button: A → B → C

**Expected Results:**

- ✅ Back/Forward navigation hoạt động bình thường
- ✅ Cached pages load nhanh
- ✅ No "No internet" errors

### Test Case 4: Static Assets Offline

**Steps:**

1. ✅ Online: Load trang có images, CSS, JS
2. ✅ Set offline mode
3. ✅ Refresh trang
4. ✅ Navigate tới trang khác có assets

**Expected Results:**

- ✅ CSS/JS files load từ cache
- ✅ Images hiển thị từ cache hoặc placeholder
- ✅ Fonts load từ cache

### Test Case 5: Recovery When Back Online

**Steps:**

1. ✅ Đang ở offline mode với offline fallback page
2. ✅ Set lại "Online" trong Network tab
3. ✅ Click "Thử lại" button
4. ✅ Hoặc navigate tới trang mới

**Expected Results:**

- ✅ Trang load thành công từ network
- ✅ New content được cache cho offline
- ✅ Auto-retry mechanism hoạt động

### Test Case 6: API Calls Offline

**Steps:**

1. ✅ Online: Thực hiện các API calls
2. ✅ Set offline mode
3. ✅ Thực hiện lại các API calls đã cache
4. ✅ Thực hiện API calls mới chưa cache

**Expected Results:**

- ✅ Cached API responses trả về thành công
- ✅ New API calls trả về offline error message
- ✅ App không crash

## 🐛 Debugging

### Service Worker Console

```javascript
// Trong DevTools Console
navigator.serviceWorker.getRegistration().then((reg) => {
  console.log('SW Registration:', reg)
  console.log('SW State:', reg.active?.state)
})

// Check caches
caches.keys().then((names) => console.log('Cache Names:', names))
caches.open('hddt-pages-cache-v1').then((cache) =>
  cache.keys().then((keys) =>
    console.log(
      'Cached Pages:',
      keys.map((k) => k.url)
    )
  )
)
```

### Network Tab Analysis

- ✅ Kiểm tra **Size** column: `(from ServiceWorker)` or `(from disk cache)`
- ✅ **Status**: 200 cho cached, 503 cho offline fallback
- ✅ **Time**: Cached requests should be very fast (<10ms)

## 📊 Performance Metrics

### Good Performance Indicators:

- ✅ **First page load**: < 3s (online)
- ✅ **Cached page load**: < 500ms (offline)
- ✅ **Offline fallback**: < 100ms
- ✅ **Cache hit ratio**: > 80% for repeat visits

### Cache Size Monitoring:

```javascript
// Check cache sizes
navigator.storage.estimate().then((estimate) => {
  console.log('Storage used:', estimate.usage)
  console.log('Storage quota:', estimate.quota)
  console.log('Percentage used:', ((estimate.usage / estimate.quota) * 100).toFixed(2) + '%')
})
```

## 🔄 Reset Test Environment

Nếu cần reset để test lại:

```javascript
// Clear all caches
caches
  .keys()
  .then((names) => {
    return Promise.all(names.map((name) => caches.delete(name)))
  })
  .then(() => console.log('All caches cleared'))

// Unregister service worker
navigator.serviceWorker
  .getRegistrations()
  .then((registrations) => {
    return Promise.all(registrations.map((reg) => reg.unregister()))
  })
  .then(() => console.log('All service workers unregistered'))
```

## ✅ Success Criteria

App được coi là thành công khi:

1. ✅ **No Browser "No Internet" Pages**: User không bao giờ thấy trang "No internet" của browser
2. ✅ **Graceful Degradation**: App hoạt động partial khi offline
3. ✅ **User Feedback**: Clear messaging về offline state
4. ✅ **Quick Recovery**: Nhanh chóng hoạt động lại khi online
5. ✅ **Data Integrity**: Không mất data hoặc state khi offline/online
6. ✅ **Navigation Works**: Back/forward/refresh hoạt động offline

## 🚨 Common Issues & Solutions

### Issue: "No Internet" vẫn xuất hiện

**Solution:**

- Check service worker registration
- Verify navigation requests được handle
- Ensure offline fallback page được cache đúng

### Issue: Static assets không load

**Solution:**

- Check RUNTIME_CACHE_NAME caching logic
- Verify asset URLs match cache keys
- Check cache storage limits

### Issue: Back button không hoạt động

**Solution:**

- Ensure SPA routing fallback tới index.html
- Check navigation request handling
- Verify history API compatibility
