import { useEffect, useRef, useState } from 'react'

/**
 * Hook for debouncing a value
 */
export function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * Hook for throttling a function
 */
export function useThrottle<T extends (...args: unknown[]) => unknown>(func: T, delay: number) {
  const lastRan = useRef<number>(Date.now())

  return (...args: Parameters<T>) => {
    if (Date.now() - lastRan.current >= delay) {
      func(...args)
      lastRan.current = Date.now()
    }
  }
}

/**
 * Hook for managing async operations with loading, error, and data states
 */
export function useAsync<T, E = Error>() {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<E | null>(null)

  const execute = async (asyncFunction: () => Promise<T>) => {
    try {
      setLoading(true)
      setError(null)
      const result = await asyncFunction()
      setData(result)
      return result
    } catch (err) {
      setError(err as E)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setData(null)
    setError(null)
    setLoading(false)
  }

  return {
    data,
    loading,
    error,
    execute,
    reset
  }
}

/**
 * Hook for managing form input states
 */
export function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValue(event.target.value)
  }

  const reset = () => setValue(initialValue)
  const clear = () => setValue('')

  return {
    value,
    setValue,
    handleChange,
    reset,
    clear
  }
}
