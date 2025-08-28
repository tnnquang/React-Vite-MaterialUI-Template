import dayjs from 'dayjs'
import 'dayjs/locale/vi'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import relativeTime from 'dayjs/plugin/relativeTime'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { debounce } from 'lodash'

// Configure dayjs
dayjs.extend(relativeTime)
dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(customParseFormat)
dayjs.locale('vi')

// ========== DATE & TIME UTILITIES ==========

/**
 * Format date to Vietnamese format
 */
export function formatDate(date: string | Date | dayjs.Dayjs, format = 'DD/MM/YYYY'): string {
  return dayjs(date).format(format)
}

/**
 * Format datetime to Vietnamese format
 */
export function formatDateTime(date: string | Date | dayjs.Dayjs, format = 'DD/MM/YYYY HH:mm:ss'): string {
  return dayjs(date).format(format)
}

/**
 * Format time only
 */
export function formatTime(date: string | Date | dayjs.Dayjs, format = 'HH:mm:ss'): string {
  return dayjs(date).format(format)
}

/**
 * Get relative time (e.g., "2 phút trước")
 */
export function formatRelativeTime(date: string | Date | dayjs.Dayjs): string {
  return dayjs(date).fromNow()
}

/**
 * Check if date is today
 */
export function isToday(date: string | Date | dayjs.Dayjs): boolean {
  return dayjs(date).isSame(dayjs(), 'day')
}

/**
 * Check if date is yesterday
 */
export function isYesterday(date: string | Date | dayjs.Dayjs): boolean {
  return dayjs(date).isSame(dayjs().subtract(1, 'day'), 'day')
}

/**
 * Get start of day
 */
export function getStartOfDay(date?: string | Date | dayjs.Dayjs): dayjs.Dayjs {
  return dayjs(date).startOf('day')
}

/**
 * Get end of day
 */
export function getEndOfDay(date?: string | Date | dayjs.Dayjs): dayjs.Dayjs {
  return dayjs(date).endOf('day')
}

/**
 * Get date range for current month
 */
export function getCurrentMonthRange(): { start: dayjs.Dayjs; end: dayjs.Dayjs } {
  const now = dayjs()
  return {
    start: now.startOf('month'),
    end: now.endOf('month')
  }
}

/**
 * Get date range for current year
 */
export function getCurrentYearRange(): { start: dayjs.Dayjs; end: dayjs.Dayjs } {
  const now = dayjs()
  return {
    start: now.startOf('year'),
    end: now.endOf('year')
  }
}

/**
 * Calculate age from birthdate
 */
export function calculateAge(birthDate: string | Date | dayjs.Dayjs): number {
  return dayjs().diff(dayjs(birthDate), 'year')
}

/**
 * Get days between two dates
 */
export function getDaysBetween(start: string | Date | dayjs.Dayjs, end: string | Date | dayjs.Dayjs): number {
  return dayjs(end).diff(dayjs(start), 'day')
}

/**
 * Convert seconds to human readable format
 */
export function secondsToHumanReadable(seconds: number): string {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  const parts = []
  if (days > 0) parts.push(`${days} ngày`)
  if (hours > 0) parts.push(`${hours} giờ`)
  if (minutes > 0) parts.push(`${minutes} phút`)
  if (secs > 0 || parts.length === 0) parts.push(`${secs} giây`)

  return parts.join(' ')
}

// ========== NUMBER FORMATTING UTILITIES ==========

/**
 * Format number with thousand separators (Vietnamese format)
 */
export function formatNumber(
  value: number | string,
  options?: {
    minimumFractionDigits?: number
    maximumFractionDigits?: number
    useGrouping?: boolean
  }
): string {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '0'

  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
    useGrouping: options?.useGrouping ?? true
  }).format(num)
}

/**
 * Format currency (VND)
 */
export function formatCurrency(
  value: number | string,
  currency = 'VND',
  options?: {
    minimumFractionDigits?: number
    maximumFractionDigits?: number
  }
) {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '0 ₫'

  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency,
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 0
  }).format(num)
}

/**
 * Format percentage
 */
export function formatPercentage(value: number | string, decimals = 1) {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '0%'

  return `${(num * 100).toFixed(decimals)}%`
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number) {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

/**
 * Format large numbers with K, M, B suffixes
 */
export function formatCompactNumber(num: number) {
  if (num >= 1000000000) {
    return `${(num / 1000000000).toFixed(1)}B`
  }
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`
  }
  return num.toString()
}

/**
 * Round number to specified decimal places
 */
export function roundNumber(num: number, decimals = 2) {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals)
}

// ========== STRING UTILITIES ==========

/**
 * Capitalize first letter
 */
export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Convert to title case
 */
export function toTitleCase(str: string) {
  return str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase())
}

/**
 * Truncate string with ellipsis
 */
export function truncateString(str: string, maxLength: number) {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}

/**
 * Remove Vietnamese accents
 */
export function removeVietnameseAccents(str: string) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
}

/**
 * Generate slug from string
 */
export function generateSlug(str: string) {
  return removeVietnameseAccents(str)
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/**
 * Extract initials from name
 */
export function getInitials(name: string) {
  return name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Mask sensitive information
 */
export function maskString(str: string, maskChar = '*', visibleChars = 4) {
  if (str.length <= visibleChars) return str
  const masked = maskChar.repeat(str.length - visibleChars)
  return str.slice(0, visibleChars) + masked
}

/**
 * Mask phone number
 */
export function maskPhoneNumber(phone: string) {
  if (phone.length <= 4) return phone
  return phone.slice(0, 3) + '****' + phone.slice(-3)
}

/**
 * Mask email
 */
export function maskEmail(email: string) {
  const [username, domain] = email.split('@')
  if (!domain) return email

  const maskedUsername = username.length > 2 ? username.slice(0, 2) + '*'.repeat(username.length - 2) : username

  return `${maskedUsername}@${domain}`
}

// ========== VALIDATION UTILITIES ==========

/**
 * Check if value is empty
 */
export function isEmpty(value: unknown) {
  if (value == null) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * Validate email format
 */
export function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate Vietnamese phone number
 */
export function isValidPhoneNumber(phone: string) {
  const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/
  return phoneRegex.test(phone)
}

/**
 * Validate URL format
 */
export function isValidUrl(url: string) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Check if number is within range
 */
export function isInRange(value: number, min: number, max: number) {
  return value >= min && value <= max
}

// ========== ARRAY UTILITIES ==========

/**
 * Remove duplicates from array
 */
export function uniqueArray<T>(array: T[]): T[] {
  return [...new Set(array)]
}

/**
 * Group array by key
 */
export function groupBy<T, K extends keyof T>(array: T[], key: K): Record<string, T[]> {
  return array.reduce(
    (groups, item) => {
      const groupKey = String(item[key])
      if (!groups[groupKey]) {
        groups[groupKey] = []
      }
      groups[groupKey].push(item)
      return groups
    },
    {} as Record<string, T[]>
  )
}

/**
 * Sort array by multiple keys
 */
export function sortBy<T>(array: T[], ...keys: (keyof T)[]): T[] {
  return [...array].sort((a, b) => {
    for (const key of keys) {
      if (a[key] < b[key]) return -1
      if (a[key] > b[key]) return 1
    }
    return 0
  })
}

/**
 * Chunk array into smaller arrays
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

// ========== OBJECT UTILITIES ==========

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * Pick specific keys from object
 */
export function pick<T extends Record<string, unknown>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>
  keys.forEach((key) => {
    if (key in obj) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * Omit specific keys from object
 */
export function omit<T, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj }
  keys.forEach((key) => {
    delete result[key]
  })
  return result
}

/**
 * Check if object has nested property
 */
export function hasNestedProperty(obj: Record<string, unknown>, path: string) {
  return (
    path.split('.').reduce((current: unknown, key) => {
      return current && typeof current === 'object' && current !== null && key in current
        ? (current as Record<string, unknown>)[key]
        : undefined
    }, obj as unknown) !== undefined
  )
}

/**
 * Get nested property value safely
 */
export function getNestedProperty<T>(obj: Record<string, unknown>, path: string, defaultValue?: T): T | undefined {
  const result = path.split('.').reduce((current: unknown, key) => {
    return current && typeof current === 'object' && current !== null && key in current
      ? (current as Record<string, unknown>)[key]
      : undefined
  }, obj as unknown)

  return result !== undefined ? (result as T) : defaultValue
}

// ========== ASYNC UTILITIES ==========

/**
 * Sleep/delay function
 */
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Retry async function with exponential backoff
 */
export async function retryWithBackoff<T>(fn: () => Promise<T>, maxRetries = 3, baseDelay = 1000): Promise<T> {
  let lastError: Error

  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      if (i === maxRetries) break

      const delay = baseDelay * Math.pow(2, i)
      await sleep(delay)
    }
  }

  throw lastError!
}

/**
 * Debounced function creator
 */
export function createDebouncedFunction<T extends (...args: unknown[]) => unknown>(func: T, wait = 300) {
  return debounce(func, wait)
}

/**
 * Timeout wrapper for promises
 */
export function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Timeout')), timeoutMs))
  ])
}

// ========== BROWSER UTILITIES ==========

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.select()
    const success = document.execCommand('copy')
    document.body.removeChild(textArea)
    return success
  }
}

/**
 * Download file from URL
 */
export function downloadFile(url: string, filename?: string) {
  const link = document.createElement('a')
  link.href = url
  if (filename) link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Get browser info
 */
export function getBrowserInfo() {
  const userAgent = navigator.userAgent
  let browserName = 'Unknown'
  let browserVersion = 'Unknown'

  if (userAgent.includes('Chrome')) {
    browserName = 'Chrome'
    browserVersion = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown'
  } else if (userAgent.includes('Firefox')) {
    browserName = 'Firefox'
    browserVersion = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown'
  } else if (userAgent.includes('Safari')) {
    browserName = 'Safari'
    browserVersion = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown'
  } else if (userAgent.includes('Edge')) {
    browserName = 'Edge'
    browserVersion = userAgent.match(/Edge\/([0-9.]+)/)?.[1] || 'Unknown'
  }

  return { name: browserName, version: browserVersion }
}

/**
 * Check if user is on mobile device
 */
export function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
}

/**
 * Get device type
 */
export function getDeviceType() {
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

// ========== LOCAL STORAGE UTILITIES ==========

/**
 * Safe localStorage wrapper
 */
export const storage = {
  set<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  },

  get<T>(key: string, defaultValue?: T): T | undefined {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  },

  remove(key: string): boolean {
    try {
      localStorage.removeItem(key)
      return true
    } catch {
      return false
    }
  },

  clear(): boolean {
    try {
      localStorage.clear()
      return true
    } catch {
      return false
    }
  }
}

// ========== RANDOM UTILITIES ==========

/**
 * Generate random string
 */
export function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate random number in range
 */
export function generateRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Generate UUID v4
 */
export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Shuffle array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// ========== COLOR UTILITIES ==========

/**
 * Generate random hex color
 */
export function generateRandomColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`
}

/**
 * Check if color is light or dark
 */
export function isLightColor(hexColor: string) {
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 128
}

/**
 * Convert hex to RGB
 */
export function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r: number, g: number, b: number) {
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

/**
 * Check if running in development mode
 */
export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === 'development'
}

/**
 * Check if running in production mode
 */
export const isProduction = (): boolean => {
  return process.env.NODE_ENV === 'production'
}

/**
 * Get environment variable with fallback
 */
export const getEnvVar = (key: string, fallback = ''): string => {
  return process.env[key] || fallback
}

/**
 * Safe JSON parse with fallback
 */
export const safeJsonParse = <T>(str: string, fallback: T): T => {
  try {
    return JSON.parse(str)
  } catch {
    return fallback
  }
}

/**
 * Safe JSON stringify
 */
export const safeJsonStringify = (obj: unknown): string => {
  try {
    return JSON.stringify(obj)
  } catch {
    return ''
  }
}

/**
 * Create error with code
 */
export const createError = (message: string, code?: string): Error & { code?: string } => {
  const error = new Error(message) as Error & { code?: string }
  if (code) error.code = code
  return error
}

/**
 * Noop function
 */
export const noop = (): void => {
  // Do nothing
}

/**
 * Identity function
 */
export const identity = <T>(value: T): T => value

/**
 * Constant function
 */
export const constant =
  <T>(value: T) =>
  (): T =>
    value

/**
 * Compose functions
 */
export const compose =
  <T>(...fns: Array<(arg: T) => T>) =>
  (value: T): T =>
    fns.reduceRight((acc, fn) => fn(acc), value)

/**
 * Pipe functions
 */
export const pipe =
  <T>(...fns: Array<(arg: T) => T>) =>
  (value: T): T =>
    fns.reduce((acc, fn) => fn(acc), value)

/**
 * Memoize function
 */
export const memoize = <TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => TReturn
): ((...args: TArgs) => TReturn) => {
  const cache = new Map<string, TReturn>()

  return (...args: TArgs): TReturn => {
    const key = JSON.stringify(args)

    if (cache.has(key)) {
      return cache.get(key)!
    }

    const result = fn(...args)
    cache.set(key, result)
    return result
  }
}

/**
 * Throttle function
 */
export const throttle = <TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  limit: number
): ((...args: TArgs) => void) => {
  let inThrottle: boolean

  return (...args: TArgs): void => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Once function - execute only once
 */
export const once = <TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => TReturn
): ((...args: TArgs) => TReturn | undefined) => {
  let called = false
  let result: TReturn

  return (...args: TArgs): TReturn | undefined => {
    if (!called) {
      called = true
      result = fn(...args)
    }
    return result
  }
}

/**
 * Curry function
 */
export const curry = <TArgs extends unknown[], TReturn>(fn: (...args: TArgs) => TReturn, arity = fn.length) => {
  return function curried(...args: unknown[]) {
    if (args.length >= arity) {
      return fn(...(args as TArgs))
    }
    return (...nextArgs: unknown[]) => curried(...args, ...nextArgs)
  }
}

/**
 * Partial application
 */
export const partial = <TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => TReturn,
  ...partialArgs: unknown[]
): ((...args: unknown[]) => TReturn) => {
  return (...args: unknown[]): TReturn => {
    return fn(...([...partialArgs, ...args] as TArgs))
  }
}

/**
 * Check if value is promise-like
 */
export const isPromiseLike = (value: unknown): value is Promise<unknown> => {
  return value != null && typeof value === 'object' && 'then' in value
}

/**
 * Create cancelable promise
 */
export const createCancelablePromise = <T>(promise: Promise<T>): { promise: Promise<T>; cancel: () => void } => {
  let isCanceled = false

  const cancelablePromise = new Promise<T>((resolve, reject) => {
    promise
      .then((result) => {
        if (!isCanceled) resolve(result)
      })
      .catch((error) => {
        if (!isCanceled) reject(error)
      })
  })

  return {
    promise: cancelablePromise,
    cancel: () => {
      isCanceled = true
    }
  }
}

/**
 * Batch function calls
 */
export const batch = <TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs[]) => TReturn[],
  batchSize = 10,
  delay = 0
): ((...args: TArgs) => Promise<TReturn>) => {
  const queue: Array<{
    args: TArgs
    resolve: (value: TReturn) => void
    reject: (error: Error) => void
  }> = []

  let timeoutId: NodeJS.Timeout | null = null

  const processBatch = async (): Promise<void> => {
    if (queue.length === 0) return

    const batch = queue.splice(0, batchSize)
    const batchArgs = batch.map((item) => item.args)

    try {
      const results = fn(...batchArgs)
      batch.forEach((item, index) => {
        item.resolve(results[index])
      })
    } catch (error) {
      batch.forEach((item) => {
        item.reject(error as Error)
      })
    }

    if (queue.length > 0) {
      timeoutId = setTimeout(processBatch, delay)
    }
  }

  return (...args: TArgs): Promise<TReturn> => {
    return new Promise((resolve, reject) => {
      queue.push({ args, resolve, reject })

      if (!timeoutId) {
        timeoutId = setTimeout(processBatch, delay)
      }
    })
  }
}
