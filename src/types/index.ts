// Common types and interfaces

export interface ApiResponse<T = unknown> {
  data: T
  message: string
  success: boolean
  statusCode: number
}

export interface PaginatedResponse<T = unknown> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  message: string
  success: boolean
  statusCode: number
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterData {
  email: string
  password: string
  confirmPassword: string
  name: string
}

export interface ForgotPasswordData {
  email: string
}

export interface ResetPasswordData {
  token: string
  password: string
  confirmPassword: string
}

export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface UpdateProfileData {
  name?: string
  avatar?: string
}

export interface NotificationItem {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  persistent?: boolean
  createdAt: string
}

export interface Theme {
  mode: 'light' | 'dark'
  primaryColor: string
  secondaryColor: string
  fontSize: 'small' | 'medium' | 'large'
}

export interface UserPreferences {
  theme: Theme
  language: 'vi' | 'en'
  notifications: {
    email: boolean
    push: boolean
    sms: boolean
  }
}

export interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  customerEmail: string
  customerAddress: string
  issueDate: string
  dueDate: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface CreateInvoiceData {
  customerName: string
  customerEmail: string
  customerAddress: string
  dueDate: string
  items: Omit<InvoiceItem, 'id'>[]
  tax?: number
  discount?: number
  notes?: string
}

export interface UpdateInvoiceData extends Partial<CreateInvoiceData> {
  status?: Invoice['status']
}

export interface FileUpload {
  file: File
  progress: number
  status: 'pending' | 'uploading' | 'success' | 'error'
  url?: string
  error?: string
}

export interface UploadResult {
  url: string
  filename: string
  size: number
  type: string
}

export interface SearchParams {
  query?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters?: Record<string, unknown>
}

export interface TableColumn<T = unknown> {
  id: keyof T
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  width?: number | string
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export interface TableProps<T = unknown> {
  data: T[]
  columns: TableColumn<T>[]
  loading?: boolean
  pagination?: {
    page: number
    limit: number
    total: number
    onPageChange: (page: number) => void
    onLimitChange: (limit: number) => void
  }
  sorting?: {
    sortBy?: keyof T
    sortOrder?: 'asc' | 'desc'
    onSort: (sortBy: keyof T, sortOrder: 'asc' | 'desc') => void
  }
  selection?: {
    selectedRows: T[]
    onSelectionChange: (selectedRows: T[]) => void
  }
  actions?: {
    onView?: (row: T) => void
    onEdit?: (row: T) => void
    onDelete?: (row: T) => void
  }
}

export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'checkbox' | 'radio' | 'date'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  options?: { label: string; value: string | number }[]
  validation?: {
    min?: number
    max?: number
    pattern?: RegExp
    custom?: (value: unknown) => string | undefined
  }
}

export interface FormData {
  [key: string]: unknown
}

export interface FormErrors {
  [key: string]: string | undefined
}

export interface DialogProps {
  open: boolean
  onClose: () => void
  title?: string
  content?: React.ReactNode
  actions?: React.ReactNode
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  fullWidth?: boolean
  fullScreen?: boolean
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type KeyOf<T> = keyof T

export type ValueOf<T> = T[keyof T]

export type NonNullable<T> = T extends null | undefined ? never : T

export type Awaited<T> = T extends Promise<infer U> ? U : T
