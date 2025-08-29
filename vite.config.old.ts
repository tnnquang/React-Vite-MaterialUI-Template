import react from '@vitejs/plugin-react'
import path from 'path'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig, loadEnv } from 'vite'
import compression from 'vite-plugin-compression'
import { VitePWA } from 'vite-plugin-pwa'

import { pwaManifest } from './src/configs/pwa-manifest'

export default defineConfig(({ mode }) => {
  // Load environment variables based on mode
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'prod' || mode === 'production'

  console.log(`🚀 Building in ${mode} mode`)
  console.log(`📁 Using .env.${mode} file`)
  console.log(`🔧 NODE_ENV: ${env.VITE_NODE_ENV}`)

  return {
    plugins: [
      react({
        // React optimization
        jsxImportSource: '@emotion/react',
        babel: {
          plugins: isProduction ? [['babel-plugin-transform-remove-console', { exclude: ['error', 'warn'] }]] : []
        }
      }),

      // PWA Configuration with external manifest
      VitePWA({
        registerType: 'prompt',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'pwa-192x192.svg', 'pwa-512x512.svg'],
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          maximumFileSizeToCacheInBytes: 5000000, // 5MB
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
            },
            {
              urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'images-cache',
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
                }
              }
            }
          ]
        },
        manifest: pwaManifest
      }),

      // Compression plugins (only in production) - Tạm thời disable
      ...(isProduction
        ? [
            compression({
              algorithm: 'gzip',
              ext: '.gz'
            }),
            compression({
              algorithm: 'brotliCompress',
              ext: '.br'
            }),
            // Bundle analyzer (only in production)
            visualizer({
              filename: 'dist/stats.html',
              open: env.VITE_BUNDLE_ANALYZER === 'true',
              gzipSize: true,
              brotliSize: true
            })
          ]
        : [])
    ],

    server: {
      port: 3000,
      host: true, // Allow external connections
      cors: true,
      open: env.VITE_AUTO_OPEN_BROWSER === 'true'
    },

    css: {
      devSourcemap: true,
      modules: {
        localsConvention: 'camelCase'
      }
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },

    build: {
      // Minify code based on env
      minify: env.VITE_MINIFY === 'true' ? 'terser' : false,

      // Target modern browsers for better optimization
      target: 'esnext',

      // Source maps based on env
      sourcemap: env.VITE_SOURCEMAP === 'true',

      // Asset inline limit from env
      assetsInlineLimit: Number(env.VITE_ASSETS_INLINE_LIMIT) || 4096,

      // Chunk size warnings from env
      chunkSizeWarningLimit: Number(env.VITE_CHUNK_SIZE_WARNING_LIMIT) || 1000,

      // CSS code splitting
      cssCodeSplit: true,

      // Rollup options for chunking
      rollupOptions: {
        output: {
          // Manual chunk splitting for optimal caching
          manualChunks: {
            // Core React libraries
            vendor: ['react', 'react-dom'],

            // Router
            router: ['react-router-dom'],

            // UI Framework
            ui: ['@mui/material', '@mui/x-data-grid', '@emotion/react', '@emotion/styled'],

            // Utilities
            utils: ['lodash', 'axios', 'dayjs'],

            // State Management
            redux: ['@reduxjs/toolkit', 'react-redux', 'redux', 'redux-saga'],

            // Data Fetching
            query: ['@tanstack/react-query'],

            // Icons - separate chunk for better caching
            icons: ['react-icons/md']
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
      }
    },
    // Optimize dependencies
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        'lodash',
        'axios',
        // Preload critical react-icons
        'react-icons/md',
        // Preload critical UI libraries for better performance
        '@mui/material',
        '@emotion/react',
        '@emotion/styled'
      ],
      exclude: ['@vite/client', '@vite/env']
    },
    // Enable tree shaking
    define: {
      __DEV__: JSON.stringify(!isProduction),
      'process.env.NODE_ENV': JSON.stringify(mode)
    }
  }
})
