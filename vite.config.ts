import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

import { pwaManifest } from './src/configs/pwa-manifest'

export default defineConfig(({ mode }) => {
  // Load environment variables based on mode
  // Vite automatically loads .env, .env.local, .env.[mode], .env.[mode].local
  // We explicitly specify which prefixes to load (VITE_)
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const isProduction = mode === 'prod' || mode === 'production'

  console.log(`🚀 Building in ${mode} mode`)
  console.log(`📁 Loading env files in priority order:`)
  console.log(`   1. .env.${mode}.local (highest priority)`)
  console.log(`   2. .env.local`)
  console.log(`   3. .env.${mode}`)
  console.log(`   4. .env (removed - using mode-specific only)`)
  console.log(`🔧 NODE_ENV: ${env.VITE_NODE_ENV || 'not set'}`)
  console.log(`🌐 API_BASE_URL: ${env.VITE_API_BASE_URL || 'not set'}`)

  // Validate required environment variables
  const requiredEnvVars = ['VITE_NODE_ENV', 'VITE_API_BASE_URL']
  const missingVars = requiredEnvVars.filter((varName) => !env[varName])

  if (missingVars.length > 0) {
    console.warn(`⚠️  Missing required environment variables: ${missingVars.join(', ')}`)
    console.warn(`📋 Make sure your .env.${mode} file contains all required variables`)
  }

  return {
    plugins: [
      react({
        // React optimization
        jsxImportSource: '@emotion/react'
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
      })
    ],

    server: {
      port: 3000,
      host: true, // Allow external connections
      cors: true,
      open: env.VITE_AUTO_OPEN_BROWSER === 'true'
    },

    css: {
      devSourcemap: !isProduction, // Enable sourcemap for dev/uat, disable for prod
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
      // Minify code based on env (default: only in production)
      minify: env.VITE_MINIFY === 'true' || (env.VITE_MINIFY !== 'false' && isProduction) ? 'terser' : false,

      // Target modern browsers for better optimization
      target: 'esnext',

      // Source maps based on env (default: true for dev/uat, false for prod)
      sourcemap: env.VITE_SOURCEMAP === 'true' || (env.VITE_SOURCEMAP !== 'false' && !isProduction),

      // Asset inline limit from env (default: 4KB)
      assetsInlineLimit: Number(env.VITE_ASSETS_INLINE_LIMIT) || 4096,

      // Chunk size warnings from env (default: 1MB for dev, 500KB for prod)
      chunkSizeWarningLimit: Number(env.VITE_CHUNK_SIZE_WARNING_LIMIT) || (isProduction ? 500 : 1000),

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
