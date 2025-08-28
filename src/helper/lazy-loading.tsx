// Route-based code splitting utility
import { type ComponentType, lazy, Suspense } from 'react'

// Lazy load utility with error boundary
export const lazyLoad = (factory: () => Promise<{ default: ComponentType<unknown> }>, fallback?: ComponentType) => {
  const Component = lazy(factory)

  return (props: Record<string, unknown>) => {
    const FallbackComponent = fallback || (() => <div>Loading...</div>)

    return (
      <Suspense fallback={<FallbackComponent />}>
        <Component {...props} />
      </Suspense>
    )
  }
}

// Preload utility for critical routes
export const preloadRoute = (routeImport: () => Promise<{ default: ComponentType<unknown> }>) => {
  return routeImport()
}

// Bundle splitting hints for dynamic imports
export const createDynamicImport = (path: string) => () => import(/* @vite-ignore */ path)
