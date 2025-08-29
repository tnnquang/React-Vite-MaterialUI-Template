/**
 * PWA Manifest Configuration
 * Separate manifest file for better maintainability
 */

export const pwaManifest = {
  name: 'React Vite MaterialUI Template',
  short_name: 'RVMT',
  description: 'Modern React application with Vite, MaterialUI, and TypeScript',
  theme_color: '#1976d2',
  background_color: '#ffffff',
  display: 'standalone' as const,
  orientation: 'portrait-primary' as const,
  scope: '/',
  start_url: '/',
  icons: [
    {
      src: '/pwa-192x192.svg',
      sizes: '192x192',
      type: 'image/svg+xml',
      purpose: 'any maskable'
    },
    {
      src: '/pwa-512x512.svg',
      sizes: '512x512',
      type: 'image/svg+xml',
      purpose: 'any maskable'
    }
  ],
  categories: ['productivity', 'business'],
  lang: 'vi-VN',
  dir: 'ltr' as const
}

export default pwaManifest
