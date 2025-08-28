// ========== DATE & TIME CONSTANTS ==========

export const DATE_FORMATS = {
  // Vietnamese formats
  DATE_VN: 'DD/MM/YYYY',
  DATETIME_VN: 'DD/MM/YYYY HH:mm:ss',
  TIME_VN: 'HH:mm:ss',
  DATE_SHORT_VN: 'DD/MM/YY',
  MONTH_YEAR_VN: 'MM/YYYY',

  // International formats
  DATE_ISO: 'YYYY-MM-DD',
  DATETIME_ISO: 'YYYY-MM-DD HH:mm:ss',
  DATE_US: 'MM/DD/YYYY',
  DATE_EU: 'DD.MM.YYYY',

  // Display formats
  DATE_LONG: 'dddd, DD MMMM YYYY',
  DATE_MEDIUM: 'DD MMM YYYY',
  DATE_SHORT: 'DD/MM',
  TIME_12H: 'hh:mm A',
  TIME_24H: 'HH:mm'
} as const

export const TIMEZONE = {
  VIETNAM: 'Asia/Ho_Chi_Minh',
  UTC: 'UTC',
  TOKYO: 'Asia/Tokyo',
  SEOUL: 'Asia/Seoul',
  SHANGHAI: 'Asia/Shanghai'
} as const

// ========== NUMBER FORMATTING CONSTANTS ==========

export const NUMBER_FORMATS = {
  CURRENCY_VN: {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  },
  CURRENCY_USD: {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  },
  PERCENTAGE: {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2
  },
  DECIMAL: {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }
} as const

export const CURRENCY_SYMBOLS = {
  VND: '₫',
  USD: '$',
  EUR: '€',
  JPY: '¥',
  KRW: '₩',
  CNY: '¥'
} as const

// ========== VALIDATION CONSTANTS ==========

export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_VN: /^(0[3|5|7|8|9])+([0-9]{8})$/,
  PHONE_INTERNATIONAL: /^\+?[1-9]\d{1,14}$/,
  URL: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/,
  PASSWORD_STRONG: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  TAX_CODE_VN: /^[0-9]{10}(-[0-9]{3})?$/,
  CITIZEN_ID_VN: /^[0-9]{9}|[0-9]{12}$/,
  PASSPORT: /^[A-Z]{1,2}[0-9]{6,9}$/,
  IPV4: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,
  NUMERIC_ONLY: /^[0-9]+$/,
  ALPHA_ONLY: /^[a-zA-Z]+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/
} as const

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Trường này là bắt buộc',
  EMAIL_INVALID: 'Email không hợp lệ',
  PHONE_INVALID: 'Số điện thoại không hợp lệ',
  URL_INVALID: 'URL không hợp lệ',
  PASSWORD_WEAK: 'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt',
  TAX_CODE_INVALID: 'Mã số thuế không hợp lệ',
  CITIZEN_ID_INVALID: 'CMND/CCCD không hợp lệ',
  PASSPORT_INVALID: 'Số hộ chiếu không hợp lệ',
  MIN_LENGTH: (min: number) => `Tối thiểu ${min} ký tự`,
  MAX_LENGTH: (max: number) => `Tối đa ${max} ký tự`,
  MIN_VALUE: (min: number) => `Giá trị tối thiểu là ${min}`,
  MAX_VALUE: (max: number) => `Giá trị tối đa là ${max}`,
  RANGE: (min: number, max: number) => `Giá trị phải từ ${min} đến ${max}`,
  FILE_SIZE_EXCEEDED: (maxSize: string) => `Kích thước file không được vượt quá ${maxSize}`,
  FILE_TYPE_INVALID: (allowedTypes: string) => `Chỉ chấp nhận file ${allowedTypes}`,
  DATE_INVALID: 'Ngày không hợp lệ',
  DATE_FUTURE: 'Ngày không được ở tương lai',
  DATE_PAST: 'Ngày không được ở quá khứ'
} as const

// ========== FILE CONSTANTS ==========

export const FILE_TYPES = {
  IMAGE: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'],
  DOCUMENT: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'],
  ARCHIVE: ['zip', 'rar', '7z', 'tar', 'gz'],
  VIDEO: ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'],
  AUDIO: ['mp3', 'wav', 'flac', 'aac', 'ogg'],
  TEXT: ['txt', 'csv', 'json', 'xml', 'html', 'css', 'js', 'ts']
} as const

export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5MB
  DOCUMENT: 10 * 1024 * 1024, // 10MB
  VIDEO: 100 * 1024 * 1024, // 100MB
  AUDIO: 50 * 1024 * 1024, // 50MB
  GENERAL: 20 * 1024 * 1024 // 20MB
} as const

export const MIME_TYPES = {
  PDF: 'application/pdf',
  EXCEL: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  WORD: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  JSON: 'application/json',
  CSV: 'text/csv',
  XML: 'application/xml',
  ZIP: 'application/zip',
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  GIF: 'image/gif',
  SVG: 'image/svg+xml'
} as const

// ========== HTTP CONSTANTS ==========

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503
} as const

export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  HEAD: 'HEAD',
  OPTIONS: 'OPTIONS'
} as const

// ========== INVOICE CONSTANTS ==========

export const INVOICE_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  SENT: 'sent',
  VIEWED: 'viewed',
  PAID: 'paid',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled'
} as const

export const INVOICE_STATUS_LABELS = {
  [INVOICE_STATUS.DRAFT]: 'Bản nháp',
  [INVOICE_STATUS.PENDING]: 'Chờ xử lý',
  [INVOICE_STATUS.SENT]: 'Đã gửi',
  [INVOICE_STATUS.VIEWED]: 'Đã xem',
  [INVOICE_STATUS.PAID]: 'Đã thanh toán',
  [INVOICE_STATUS.OVERDUE]: 'Quá hạn',
  [INVOICE_STATUS.CANCELLED]: 'Đã hủy'
} as const

export const INVOICE_STATUS_COLORS = {
  [INVOICE_STATUS.DRAFT]: '#9E9E9E',
  [INVOICE_STATUS.PENDING]: '#FF9800',
  [INVOICE_STATUS.SENT]: '#2196F3',
  [INVOICE_STATUS.VIEWED]: '#9C27B0',
  [INVOICE_STATUS.PAID]: '#4CAF50',
  [INVOICE_STATUS.OVERDUE]: '#F44336',
  [INVOICE_STATUS.CANCELLED]: '#607D8B'
} as const

export const PAYMENT_METHODS = {
  CASH: 'cash',
  BANK_TRANSFER: 'bank_transfer',
  CREDIT_CARD: 'credit_card',
  E_WALLET: 'e_wallet',
  QR_CODE: 'qr_code'
} as const

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.CASH]: 'Tiền mặt',
  [PAYMENT_METHODS.BANK_TRANSFER]: 'Chuyển khoản',
  [PAYMENT_METHODS.CREDIT_CARD]: 'Thẻ tín dụng',
  [PAYMENT_METHODS.E_WALLET]: 'Ví điện tử',
  [PAYMENT_METHODS.QR_CODE]: 'Mã QR'
} as const

export const TAX_RATES = {
  VAT_0: 0,
  VAT_5: 0.05,
  VAT_8: 0.08,
  VAT_10: 0.1
} as const

export const TAX_RATE_LABELS = {
  [TAX_RATES.VAT_0]: '0%',
  [TAX_RATES.VAT_5]: '5%',
  [TAX_RATES.VAT_8]: '8%',
  [TAX_RATES.VAT_10]: '10%'
} as const

// ========== UI CONSTANTS ==========

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
} as const

export const DEVICE_BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1200,
  WIDE: 1600
} as const

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
} as const

export const NOTIFICATION_DURATIONS = {
  SHORT: 3000,
  MEDIUM: 5000,
  LONG: 8000,
  PERSISTENT: 0
} as const

export const MODAL_SIZES = {
  SMALL: 'sm',
  MEDIUM: 'md',
  LARGE: 'lg',
  EXTRA_LARGE: 'xl'
} as const

// ========== PAGINATION CONSTANTS ==========

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
} as const

export const SORT_DIRECTIONS = {
  ASC: 'asc',
  DESC: 'desc'
} as const

// ========== LOCALIZATION CONSTANTS ==========

export const SUPPORTED_LANGUAGES = {
  VI: 'vi',
  EN: 'en',
  JA: 'ja',
  KO: 'ko',
  ZH: 'zh'
} as const

export const LANGUAGE_LABELS = {
  [SUPPORTED_LANGUAGES.VI]: 'Tiếng Việt',
  [SUPPORTED_LANGUAGES.EN]: 'English',
  [SUPPORTED_LANGUAGES.JA]: '日本語',
  [SUPPORTED_LANGUAGES.KO]: '한국어',
  [SUPPORTED_LANGUAGES.ZH]: '中文'
} as const

export const DEFAULT_LOCALE = SUPPORTED_LANGUAGES.VI

// ========== API CONSTANTS ==========

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email'
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    CHANGE_PASSWORD: '/users/change-password',
    UPLOAD_AVATAR: '/users/avatar'
  },
  INVOICES: {
    LIST: '/invoices',
    CREATE: '/invoices',
    DETAIL: (id: string) => `/invoices/${id}`,
    UPDATE: (id: string) => `/invoices/${id}`,
    DELETE: (id: string) => `/invoices/${id}`,
    SEND: (id: string) => `/invoices/${id}/send`,
    DUPLICATE: (id: string) => `/invoices/${id}/duplicate`,
    DOWNLOAD: (id: string) => `/invoices/${id}/download`
  },
  CUSTOMERS: {
    LIST: '/customers',
    CREATE: '/customers',
    DETAIL: (id: string) => `/customers/${id}`,
    UPDATE: (id: string) => `/customers/${id}`,
    DELETE: (id: string) => `/customers/${id}`
  },
  REPORTS: {
    STATISTICS: '/reports/statistics',
    REVENUE: '/reports/revenue',
    INVOICES: '/reports/invoices',
    CUSTOMERS: '/reports/customers',
    EXPORT: '/reports/export'
  }
} as const

export const REQUEST_TIMEOUT = 30000 // 30 seconds

export const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  BASE_DELAY: 1000,
  MAX_DELAY: 10000
} as const

// ========== STORAGE KEYS ==========

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_PROFILE: 'user_profile',
  USER_PREFERENCES: 'user_preferences',
  THEME_MODE: 'theme_mode',
  LANGUAGE: 'language',
  RECENT_SEARCHES: 'recent_searches',
  DRAFT_INVOICE: 'draft_invoice',
  FORM_DATA: 'form_data',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
  TABLE_SETTINGS: 'table_settings'
} as const

// ========== ERROR CODES ==========

export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
} as const

export const ERROR_MESSAGES = {
  [ERROR_CODES.NETWORK_ERROR]: 'Lỗi kết nối mạng',
  [ERROR_CODES.TIMEOUT_ERROR]: 'Hết thời gian chờ',
  [ERROR_CODES.UNAUTHORIZED]: 'Không có quyền truy cập',
  [ERROR_CODES.FORBIDDEN]: 'Bị cấm truy cập',
  [ERROR_CODES.NOT_FOUND]: 'Không tìm thấy dữ liệu',
  [ERROR_CODES.VALIDATION_ERROR]: 'Dữ liệu không hợp lệ',
  [ERROR_CODES.SERVER_ERROR]: 'Lỗi máy chủ',
  [ERROR_CODES.UNKNOWN_ERROR]: 'Lỗi không xác định'
} as const

// ========== EXPORT FORMATS ==========

export const EXPORT_FORMATS = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv',
  JSON: 'json'
} as const

export const EXPORT_FORMAT_LABELS = {
  [EXPORT_FORMATS.PDF]: 'PDF',
  [EXPORT_FORMATS.EXCEL]: 'Excel',
  [EXPORT_FORMATS.CSV]: 'CSV',
  [EXPORT_FORMATS.JSON]: 'JSON'
} as const

// ========== REPORT PERIODS ==========

export const REPORT_PERIODS = {
  TODAY: 'today',
  WEEK: 'week',
  MONTH: 'month',
  QUARTER: 'quarter',
  YEAR: 'year',
  CUSTOM: 'custom'
} as const

export const REPORT_PERIOD_LABELS = {
  [REPORT_PERIODS.TODAY]: 'Hôm nay',
  [REPORT_PERIODS.WEEK]: 'Tuần này',
  [REPORT_PERIODS.MONTH]: 'Tháng này',
  [REPORT_PERIODS.QUARTER]: 'Quý này',
  [REPORT_PERIODS.YEAR]: 'Năm này',
  [REPORT_PERIODS.CUSTOM]: 'Tùy chỉnh'
} as const

// ========== CHART COLORS ==========

export const CHART_COLORS = [
  '#1f77b4',
  '#ff7f0e',
  '#2ca02c',
  '#d62728',
  '#9467bd',
  '#8c564b',
  '#e377c2',
  '#7f7f7f',
  '#bcbd22',
  '#17becf',
  '#aec7e8',
  '#ffbb78',
  '#98df8a',
  '#ff9896',
  '#c5b0d5',
  '#c49c94',
  '#f7b6d3',
  '#c7c7c7',
  '#dbdb8d',
  '#9edae5'
] as const

// ========== ENVIRONMENT ==========

export const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  STAGING: 'staging',
  PRODUCTION: 'production'
} as const

export const NODE_ENV = process.env.NODE_ENV || ENVIRONMENTS.DEVELOPMENT

export const IS_DEVELOPMENT = NODE_ENV === ENVIRONMENTS.DEVELOPMENT
export const IS_PRODUCTION = NODE_ENV === ENVIRONMENTS.PRODUCTION
export const IS_STAGING = NODE_ENV === ENVIRONMENTS.STAGING
