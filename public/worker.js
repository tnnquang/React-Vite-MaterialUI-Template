/**
 * Web Worker for Heavy Computations
 * Handles CPU-intensive tasks without blocking the main thread
 */

// Worker state
let isProcessing = false
const taskQueue = []

// Task types registry
const TASK_TYPES = {
  DATA_PROCESSING: 'DATA_PROCESSING',
  IMAGE_PROCESSING: 'IMAGE_PROCESSING',
  CALCULATION: 'CALCULATION',
  FILE_PARSING: 'FILE_PARSING',
  SORT_LARGE_DATASET: 'SORT_LARGE_DATASET',
  SEARCH_FILTER: 'SEARCH_FILTER',
  EXPORT_DATA: 'EXPORT_DATA'
}

// Listen for messages from main thread
self.addEventListener('message', async (event) => {
  const { type, taskId, payload } = event.data

  console.log('[Worker] Received task:', type, taskId)

  try {
    let result

    switch (type) {
      case TASK_TYPES.DATA_PROCESSING:
        result = await processData(payload)
        break

      case TASK_TYPES.IMAGE_PROCESSING:
        result = await processImage(payload)
        break

      case TASK_TYPES.CALCULATION:
        result = await performCalculation(payload)
        break

      case TASK_TYPES.FILE_PARSING:
        result = await parseFile(payload)
        break

      case TASK_TYPES.SORT_LARGE_DATASET:
        result = await sortLargeDataset(payload)
        break

      case TASK_TYPES.SEARCH_FILTER:
        result = await searchAndFilter(payload)
        break

      case TASK_TYPES.EXPORT_DATA:
        result = await exportData(payload)
        break

      default:
        throw new Error(`Unknown task type: ${type}`)
    }

    // Send success result back to main thread
    self.postMessage({
      taskId,
      type: 'TASK_COMPLETED',
      result,
      timestamp: Date.now()
    })
  } catch (error) {
    console.error('[Worker] Task failed:', taskId, error)

    // Send error result back to main thread
    self.postMessage({
      taskId,
      type: 'TASK_FAILED',
      error: error.message,
      timestamp: Date.now()
    })
  }
})

// Task implementations

/**
 * Process large datasets
 */
async function processData(payload) {
  const { data, operations = [] } = payload
  let result = [...data]

  for (const operation of operations) {
    switch (operation.type) {
      case 'map':
        result = result.map(operation.fn)
        break

      case 'filter':
        result = result.filter(operation.fn)
        break

      case 'reduce':
        result = result.reduce(operation.fn, operation.initialValue)
        break

      case 'sort':
        result = result.sort(operation.fn)
        break

      case 'group':
        result = groupBy(result, operation.key)
        break

      default:
        console.warn('[Worker] Unknown operation:', operation.type)
    }

    // Report progress for large datasets
    if (data.length > 1000) {
      self.postMessage({
        type: 'PROGRESS',
        progress: Math.round(((operations.indexOf(operation) + 1) / operations.length) * 100)
      })
    }
  }

  return result
}

/**
 * Process images (resize, compress, etc.)
 */
async function processImage(payload) {
  const { imageData, operations = [] } = payload

  // Create canvas for image processing
  const canvas = new OffscreenCanvas(imageData.width, imageData.height)
  const ctx = canvas.getContext('2d')

  // Put image data on canvas
  ctx.putImageData(imageData, 0, 0)

  for (const operation of operations) {
    switch (operation.type) {
      case 'resize':
        // Implementation for image resize
        break

      case 'compress':
        // Implementation for image compression
        break

      case 'filter':
        // Apply image filters
        break

      default:
        console.warn('[Worker] Unknown image operation:', operation.type)
    }
  }

  return ctx.getImageData(0, 0, canvas.width, canvas.height)
}

/**
 * Perform heavy calculations
 */
async function performCalculation(payload) {
  const { type, data } = payload

  switch (type) {
    case 'prime':
      return calculatePrimes(data.max)

    case 'fibonacci':
      return calculateFibonacci(data.n)

    case 'factorial':
      return calculateFactorial(data.n)

    case 'matrix':
      return multiplyMatrices(data.matrixA, data.matrixB)

    case 'statistics':
      return calculateStatistics(data.numbers)

    default:
      throw new Error(`Unknown calculation type: ${type}`)
  }
}

/**
 * Parse large files (CSV, JSON, etc.)
 */
async function parseFile(payload) {
  const { content, type, options = {} } = payload

  switch (type) {
    case 'csv':
      return parseCSV(content, options)

    case 'json':
      return JSON.parse(content)

    case 'xml':
      return parseXML(content)

    default:
      throw new Error(`Unsupported file type: ${type}`)
  }
}

/**
 * Sort large datasets efficiently
 */
async function sortLargeDataset(payload) {
  const { data, sortKey, sortOrder = 'asc' } = payload

  // Use efficient sorting algorithm for large datasets
  const sorted = [...data].sort((a, b) => {
    const aVal = sortKey ? a[sortKey] : a
    const bVal = sortKey ? b[sortKey] : b

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
    return 0
  })

  return sorted
}

/**
 * Search and filter large datasets
 */
async function searchAndFilter(payload) {
  const { data, searchTerm, searchFields, filters = [] } = payload

  let result = [...data]

  // Apply search
  if (searchTerm && searchFields) {
    const lowerSearchTerm = searchTerm.toLowerCase()
    result = result.filter((item) =>
      searchFields.some((field) => String(item[field]).toLowerCase().includes(lowerSearchTerm))
    )
  }

  // Apply filters
  for (const filter of filters) {
    result = result.filter((item) => {
      switch (filter.operator) {
        case 'equals':
          return item[filter.field] === filter.value
        case 'contains':
          return String(item[filter.field]).includes(filter.value)
        case 'greater':
          return item[filter.field] > filter.value
        case 'less':
          return item[filter.field] < filter.value
        case 'range':
          return item[filter.field] >= filter.min && item[filter.field] <= filter.max
        default:
          return true
      }
    })
  }

  return result
}

/**
 * Export data to various formats
 */
async function exportData(payload) {
  const { data, format, options = {} } = payload

  switch (format) {
    case 'csv':
      return exportToCSV(data, options)

    case 'json':
      return JSON.stringify(data, null, options.indent || 2)

    case 'excel':
      return exportToExcel(data, options)

    default:
      throw new Error(`Unsupported export format: ${format}`)
  }
}

// Utility functions

function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const group = item[key]
    if (!groups[group]) {
      groups[group] = []
    }
    groups[group].push(item)
    return groups
  }, {})
}

function calculatePrimes(max) {
  const primes = []
  const sieve = new Array(max + 1).fill(true)
  sieve[0] = sieve[1] = false

  for (let i = 2; i <= max; i++) {
    if (sieve[i]) {
      primes.push(i)
      for (let j = i * i; j <= max; j += i) {
        sieve[j] = false
      }
    }
  }

  return primes
}

function calculateFibonacci(n) {
  if (n <= 1) return n

  let a = 0,
    b = 1
  for (let i = 2; i <= n; i++) {
    ;[a, b] = [b, a + b]
  }

  return b
}

function calculateFactorial(n) {
  if (n <= 1) return 1

  let result = 1
  for (let i = 2; i <= n; i++) {
    result *= i
  }

  return result
}

function multiplyMatrices(a, b) {
  const result = []

  for (let i = 0; i < a.length; i++) {
    result[i] = []
    for (let j = 0; j < b[0].length; j++) {
      let sum = 0
      for (let k = 0; k < b.length; k++) {
        sum += a[i][k] * b[k][j]
      }
      result[i][j] = sum
    }
  }

  return result
}

function calculateStatistics(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b)
  const sum = numbers.reduce((acc, num) => acc + num, 0)
  const mean = sum / numbers.length

  return {
    count: numbers.length,
    sum,
    mean,
    median: sorted[Math.floor(sorted.length / 2)],
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    variance: numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / numbers.length
  }
}

function parseCSV(content, options) {
  const { delimiter = ',', hasHeaders = true } = options
  const lines = content.split('\n').filter((line) => line.trim())

  const headers = hasHeaders ? lines[0].split(delimiter) : null
  const dataLines = hasHeaders ? lines.slice(1) : lines

  return dataLines.map((line) => {
    const values = line.split(delimiter)

    if (headers) {
      const row = {}
      headers.forEach((header, index) => {
        row[header.trim()] = values[index]?.trim()
      })
      return row
    }

    return values.map((val) => val.trim())
  })
}

function parseXML(content) {
  // Basic XML parsing - in real implementation, use DOMParser
  // This is a simplified version
  const parser = new DOMParser()
  return parser.parseFromString(content, 'text/xml')
}

function exportToCSV(data, options) {
  const { delimiter = ',', includeHeaders = true } = options

  if (!Array.isArray(data) || data.length === 0) {
    return ''
  }

  const headers = Object.keys(data[0])
  let csv = ''

  if (includeHeaders) {
    csv += headers.join(delimiter) + '\n'
  }

  csv += data
    .map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          // Escape values that contain delimiter or quotes
          if (typeof value === 'string' && (value.includes(delimiter) || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value
        })
        .join(delimiter)
    )
    .join('\n')

  return csv
}

function exportToExcel(data, options) {
  // This would require a library like xlsx-populate or similar
  // For now, return CSV format as fallback
  return exportToCSV(data, options)
}

console.log('[Worker] Web Worker initialized and ready')
