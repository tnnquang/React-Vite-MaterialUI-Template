import { useCallback, useState } from 'react'

/**
 * Hook for managing boolean toggle state
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => setValue((prev) => !prev), [])
  const setTrue = useCallback(() => setValue(true), [])
  const setFalse = useCallback(() => setValue(false), [])

  return {
    value,
    toggle,
    setTrue,
    setFalse,
    setValue
  }
}

/**
 * Hook for managing counter state with increment, decrement, and reset
 */
export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback((step = 1) => {
    setCount((prev) => prev + step)
  }, [])

  const decrement = useCallback((step = 1) => {
    setCount((prev) => prev - step)
  }, [])

  const reset = useCallback(() => {
    setCount(initialValue)
  }, [initialValue])

  return {
    count,
    increment,
    decrement,
    reset,
    setCount
  }
}

/**
 * Hook for managing array state with utility methods
 */
export function useArray<T>(initialArray: T[] = []) {
  const [array, setArray] = useState<T[]>(initialArray)

  const push = useCallback((element: T) => {
    setArray((prev) => [...prev, element])
  }, [])

  const filter = useCallback((callback: (item: T, index: number) => boolean) => {
    setArray((prev) => prev.filter(callback))
  }, [])

  const update = useCallback((index: number, newElement: T) => {
    setArray((prev) => prev.map((item, i) => (i === index ? newElement : item)))
  }, [])

  const remove = useCallback((index: number) => {
    setArray((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clear = useCallback(() => {
    setArray([])
  }, [])

  const isEmpty = array.length === 0

  return {
    array,
    setArray,
    push,
    filter,
    update,
    remove,
    clear,
    isEmpty
  }
}
