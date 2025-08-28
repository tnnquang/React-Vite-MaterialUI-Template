import react from '@vitejs/plugin-react'
import path from 'path'
// import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig, loadEnv } from 'vite'
// import compression from 'vite-plugin-compression'
import { VitePWA } from 'vite-plugin-pwa'

// import { optimizationPlugin } from './vite.plugins' // Tạm thời disable

export default defineConfig(({ mode }) => {
  // Load environment variables based on mode
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'prod' || mode === 'production'
  const isDevelopment = mode === 'dev' || mode === 'development'
  const isUAT = mode === 'uat'

  console.log(`🚀 Building in ${mode} mode`)
  console.log(`📁 Using .env.${mode} file`)
  console.log(`🔧 NODE_ENV: ${env.VITE_NODE_ENV}`)

  return {
    plugins: [
      react(),

      // PWA Configuration
      VitePWA({
        registerType: 'prompt',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/api\./,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'api-cache',
                networkTimeoutSeconds: 10,
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            }
          ]
        },
        manifest: {
          name: 'Hóa Đơn Điện Tử',
          short_name: 'HDDT',
          description: 'Ứng dụng quản lý hóa đơn điện tử',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          display: 'standalone',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png'
            }
          ]
        }
      })

      // Compression plugins (only in production) - Tạm thời disable
      // ...(isProduction
      //   ? [
      //       compression({
      //         algorithm: 'gzip',
      //         ext: '.gz'
      //       }),
      //       compression({
      //         algorithm: 'brotliCompress',
      //         ext: '.br'
      //       }),
      //       // Bundle analyzer (only in production)
      //       visualizer({
      //         filename: 'dist/stats.html',
      //         open: env.VITE_BUNDLE_ANALYZER === 'true',
      //         gzipSize: true,
      //         brotliSize: true
      //       })
      //     ]
      //   : [])
    ],

    server: {
      port: 3000
    },
    css: {
      devSourcemap: true
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    build: {
      // Minify code based on env
      minify: env.VITE_MINIFY === 'true' ? 'terser' : false,
      // Rollup options for chunking
      rollupOptions: {
        output: {
          // Manual chunk splitting
          manualChunks: {
            // Vendor chunks
            vendor: ['react', 'react-dom'],
            router: ['react-router-dom'],
            ui: ['@mui/material', '@mui/x-data-grid', '@emotion/react', '@emotion/styled'],
            utils: ['lodash', 'axios', 'dayjs'],
            redux: ['@reduxjs/toolkit', 'react-redux', 'redux', 'redux-saga'],
            query: ['@tanstack/react-query']
          },
          // File naming patterns
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name || 'asset'
            const info = name.split('.')
            const extType = info[info.length - 1]
            if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i.test(name)) {
              return `assets/media/[name]-[hash].${extType}`
            }
            if (/\.(png|jpe?g|gif|svg|webp|avif)(\?.*)?$/i.test(name)) {
              return `assets/images/[name]-[hash].${extType}`
            }
            if (/\.(woff2?|eot|ttf|otf)(\?.*)?$/i.test(name)) {
              return `assets/fonts/[name]-[hash].${extType}`
            }
            return `assets/${extType}/[name]-[hash].${extType}`
          }
        }
      },
      // Chunk size warnings from env
      chunkSizeWarningLimit: Number(env.VITE_CHUNK_SIZE_WARNING_LIMIT) || 1000,
      // Target modern browsers for better optimization
      target: 'esnext',
      // Source maps based on env
      sourcemap: env.VITE_SOURCEMAP === 'true',
      // Asset inline limit from env
      assetsInlineLimit: Number(env.VITE_ASSETS_INLINE_LIMIT) || 4096,
      // CSS code splitting
      cssCodeSplit: true
    },
    // Optimize dependencies
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'lodash', 'axios'],
      exclude: ['@vite/client', '@vite/env']
    },
    // Enable tree shaking
    define: {
      __DEV__: JSON.stringify(!isProduction),
      'process.env.NODE_ENV': JSON.stringify(mode)
    }
  }
})
