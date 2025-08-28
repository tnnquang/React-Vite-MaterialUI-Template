# Environment Configuration Guide

Dự án này sử dụng các file môi trường riêng biệt cho từng chế độ:

## Các File Environment

- `.env` - Chứa các biến chung cho tất cả môi trường
- `.env.dev` - Cấu hình cho môi trường phát triển (development)
- `.env.uat` - Cấu hình cho môi trường UAT/Testing
- `.env.prod` - Cấu hình cho môi trường production

## Cách Sử dụng

### Development
```bash
npm run dev          # Sử dụng .env.dev
npm run build:dev    # Build với config dev
```

### UAT/Testing
```bash
npm run dev:uat      # Dev mode với config UAT
npm run build:uat    # Build với config UAT
npm run preview:uat  # Preview build UAT
```

### Production
```bash
npm run build        # Build production (mặc định)
npm run build:prod   # Build production (rõ ràng)
npm run preview:prod # Preview build production
```

## Environment Variables

### Common Variables (tất cả môi trường)
- `VITE_APP_NAME` - Tên ứng dụng
- `VITE_APP_VERSION` - Phiên bản
- `VITE_ENABLE_PWA` - Bật/tắt PWA

### Mode-specific Variables
- `VITE_API_BASE_URL` - URL API cho từng môi trường
- `VITE_NODE_ENV` - Node environment
- `VITE_MINIFY` - Có minify code không
- `VITE_SOURCEMAP` - Có tạo sourcemap không
- `VITE_DROP_CONSOLE` - Có xóa console.log không
- `VITE_ENABLE_LOGS` - Có bật logs không

## Quy trình Load Environment

Vite sẽ load các file theo thứ tự:
1. `.env` (luôn được load)
2. `.env.[mode]` (ví dụ: `.env.dev` khi chạy với `--mode dev`)

Các biến trong file mode-specific sẽ ghi đè lên file `.env` chung.

## Lưu ý

- Tất cả biến environment phải bắt đầu bằng `VITE_` để có thể sử dụng trong client
- Không commit file `.env.local` hoặc file chứa thông tin nhạy cảm
- Sử dụng `import.meta.env.VITE_VARIABLE_NAME` để truy cập trong code
