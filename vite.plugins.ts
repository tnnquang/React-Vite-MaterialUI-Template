import { type Plugin } from 'vite'

// Custom plugin for additional optimizations
export function optimizationPlugin(): Plugin {
  return {
    name: 'optimization-plugin',
    generateBundle(_options, bundle) {
      // Custom optimization logic during bundle generation
      Object.keys(bundle).forEach((fileName) => {
        const chunk = bundle[fileName]
        if (chunk.type === 'chunk' && chunk.isEntry) {
          // Add any custom optimization logic here
          console.log(`Entry chunk: ${fileName}`)
        }
      })
    }
  }
}
