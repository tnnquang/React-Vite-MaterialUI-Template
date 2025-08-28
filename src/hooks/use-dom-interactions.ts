import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Hook for detecting clicks outside of a component
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(callback: () => void, enabled = true) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!enabled) return

    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [callback, enabled])

  return ref
}

/**
 * Hook for managing hover state
 */
export function useHover<T extends HTMLElement = HTMLElement>() {
  const [isHovered, setIsHovered] = useState(false)
  const ref = useRef<T>(null)

  const handleMouseEnter = useCallback(() => setIsHovered(true), [])
  const handleMouseLeave = useCallback(() => setIsHovered(false), [])

  useEffect(() => {
    const node = ref.current
    if (node) {
      node.addEventListener('mouseenter', handleMouseEnter)
      node.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        node.removeEventListener('mouseenter', handleMouseEnter)
        node.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
    return undefined
  }, [handleMouseEnter, handleMouseLeave])

  return { ref, isHovered }
}

/**
 * Hook for managing focus state
 */
export function useFocus<T extends HTMLElement = HTMLElement>() {
  const [isFocused, setIsFocused] = useState(false)
  const ref = useRef<T>(null)

  const handleFocus = useCallback(() => setIsFocused(true), [])
  const handleBlur = useCallback(() => setIsFocused(false), [])

  useEffect(() => {
    const node = ref.current
    if (node) {
      node.addEventListener('focus', handleFocus)
      node.addEventListener('blur', handleBlur)

      return () => {
        node.removeEventListener('focus', handleFocus)
        node.removeEventListener('blur', handleBlur)
      }
    }
    return undefined
  }, [handleFocus, handleBlur])

  const setFocus = useCallback(() => {
    ref.current?.focus()
  }, [])

  return { ref, isFocused, setFocus }
}

/**
 * Hook for observing element intersection (useful for lazy loading, animations)
 */
export function useIntersectionObserver(options: IntersectionObserverInit = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
      setEntry(entry)
    }, options)

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [options])

  return { ref, isIntersecting, entry }
}
