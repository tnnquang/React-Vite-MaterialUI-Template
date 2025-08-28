import type { Dayjs } from 'dayjs'

// ========== UTILITY TYPES ==========

/**
 * Date input types
 */
export type DateInput = string | Date | Dayjs

/**
 * Number formatting options
 */
export interface NumberFormatOptions {
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  useGrouping?: boolean
}

/**
 * Currency formatting options
 */
export interface CurrencyFormatOptions {
  minimumFractionDigits?: number
  maximumFractionDigits?: number
}

/**
 * Date range interface
 */
export interface DateRange {
  start: Dayjs
  end: Dayjs
}

/**
 * Browser info interface
 */
export interface BrowserInfo {
  name: string
  version: string
}

/**
 * Device type
 */
export type DeviceType = 'mobile' | 'tablet' | 'desktop'

/**
 * RGB color interface
 */
export interface RGBColor {
  r: number
  g: number
  b: number
}

/**
 * Storage interface
 */
export interface StorageInterface {
  set: <T>(key: string, value: T) => boolean
  get: <T>(key: string, defaultValue?: T) => T | undefined
  remove: (key: string) => boolean
  clear: () => boolean
}

/**
 * Retry options
 */
export interface RetryOptions {
  maxRetries?: number
  baseDelay?: number
}

/**
 * Generic async function type
 */
export type AsyncFunction<T = unknown> = (...args: unknown[]) => Promise<T>

/**
 * Debounced function type
 */
export type DebouncedFunction<T extends (...args: unknown[]) => unknown> = T & {
  cancel: () => void
  flush: () => ReturnType<T>
}

/**
 * Validation result interface
 */
export interface ValidationResult {
  isValid: boolean
  message?: string
}

/**
 * File info interface
 */
export interface FileInfo {
  name: string
  size: number
  type: string
  lastModified: number
}

/**
 * Common API response interface
 */
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
  code?: number
}

/**
 * Pagination interface
 */
export interface Pagination {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc'

/**
 * Sort configuration
 */
export interface SortConfig<T = unknown> {
  key: keyof T
  direction: SortDirection
}

/**
 * Filter configuration
 */
export interface FilterConfig<T = unknown> {
  key: keyof T
  value: unknown
  operator?: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'gt' | 'lt' | 'gte' | 'lte'
}

/**
 * Table configuration
 */
export interface TableConfig<T = unknown> {
  data: T[]
  pagination?: Pagination
  sort?: SortConfig<T>
  filters?: FilterConfig<T>[]
}

/**
 * Form field validation
 */
export interface FieldValidation {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: unknown) => ValidationResult
}

/**
 * Form configuration
 */
export interface FormConfig {
  [key: string]: FieldValidation
}

/**
 * Upload progress interface
 */
export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

/**
 * Network status
 */
export type NetworkStatus = 'online' | 'offline' | 'slow'

/**
 * Theme mode
 */
export type ThemeMode = 'light' | 'dark' | 'auto'

/**
 * Language code
 */
export type LanguageCode = 'vi' | 'en' | 'ja' | 'ko' | 'zh'

/**
 * User preference interface
 */
export interface UserPreferences {
  theme: ThemeMode
  language: LanguageCode
  timezone: string
  dateFormat: string
  numberFormat: string
}

/**
 * Invoice status
 */
export type InvoiceStatus = 'draft' | 'pending' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled'

/**
 * Payment method
 */
export type PaymentMethod = 'cash' | 'bank_transfer' | 'credit_card' | 'e_wallet' | 'qr_code'

/**
 * Tax calculation interface
 */
export interface TaxCalculation {
  baseAmount: number
  taxRate: number
  taxAmount: number
  totalAmount: number
}

/**
 * Invoice item interface
 */
export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  discount?: number
  taxRate?: number
  totalAmount: number
}

/**
 * Customer interface
 */
export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  address?: string
  taxCode?: string
  companyName?: string
}

/**
 * Invoice interface
 */
export interface Invoice {
  id: string
  number: string
  customerId: string
  customer: Customer
  items: InvoiceItem[]
  subtotal: number
  taxAmount: number
  discountAmount: number
  totalAmount: number
  status: InvoiceStatus
  paymentMethod?: PaymentMethod
  issueDate: string
  dueDate?: string
  paidDate?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

/**
 * Report period
 */
export type ReportPeriod = 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom'

/**
 * Chart data interface
 */
export interface ChartDataPoint {
  label: string
  value: number
  color?: string
}

/**
 * Statistics interface
 */
export interface Statistics {
  totalInvoices: number
  totalRevenue: number
  paidInvoices: number
  pendingInvoices: number
  overdueInvoices: number
  averageInvoiceValue: number
}

/**
 * Export format
 */
export type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json'

/**
 * Export options
 */
export interface ExportOptions {
  format: ExportFormat
  dateRange?: DateRange
  includeDetails?: boolean
  groupBy?: string
}

/**
 * Notification type
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info'

/**
 * Notification interface
 */
export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}
