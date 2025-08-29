import { useCallback, useEffect, useRef, useState } from 'react'

export interface WorkerTask {
  id: string
  type: string
  payload: any
  timestamp: number
  status: 'pending' | 'processing' | 'completed' | 'failed'
  result?: any
  error?: string
  progress?: number
}

export interface UseWebWorkerOptions {
  workerPath?: string
  maxConcurrentTasks?: number
  enableLogging?: boolean
}

export interface UseWebWorkerReturn {
  isSupported: boolean
  isReady: boolean
  tasks: WorkerTask[]
  runTask: <T = any>(type: string, payload: any) => Promise<T>
  cancelTask: (taskId: string) => void
  clearCompletedTasks: () => void
  getTaskById: (taskId: string) => WorkerTask | undefined
  getTasksByStatus: (status: WorkerTask['status']) => WorkerTask[]
}

/**
 * Custom hook for managing Web Worker tasks
 */
export function useWebWorker(options: UseWebWorkerOptions = {}): UseWebWorkerReturn {
  const { workerPath = '/worker.js', maxConcurrentTasks = 4, enableLogging = false } = options

  const workerRef = useRef<Worker | null>(null)
  const taskResolvers = useRef<Map<string, { resolve: Function; reject: Function }>>(new Map())

  const [isSupported] = useState(() => typeof Worker !== 'undefined')
  const [isReady, setIsReady] = useState(false)
  const [tasks, setTasks] = useState<WorkerTask[]>([])

  // Initialize worker
  useEffect(() => {
    if (!isSupported) {
      if (enableLogging) {
        console.warn('[useWebWorker] Web Workers are not supported in this environment')
      }
      return
    }

    try {
      const worker = new Worker(workerPath)
      workerRef.current = worker

      // Handle messages from worker
      worker.onmessage = (event) => {
        const { taskId, type, result, error, progress } = event.data

        if (type === 'TASK_COMPLETED') {
          const resolver = taskResolvers.current.get(taskId)
          if (resolver) {
            resolver.resolve(result)
            taskResolvers.current.delete(taskId)
          }

          setTasks((prev) =>
            prev.map((task) => (task.id === taskId ? { ...task, status: 'completed', result, progress: 100 } : task))
          )

          if (enableLogging) {
            console.log('[useWebWorker] Task completed:', taskId)
          }
        } else if (type === 'TASK_FAILED') {
          const resolver = taskResolvers.current.get(taskId)
          if (resolver) {
            resolver.reject(new Error(error))
            taskResolvers.current.delete(taskId)
          }

          setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, status: 'failed', error } : task)))

          if (enableLogging) {
            console.error('[useWebWorker] Task failed:', taskId, error)
          }
        } else if (type === 'PROGRESS') {
          setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, progress } : task)))

          if (enableLogging) {
            console.log('[useWebWorker] Task progress:', taskId, `${progress}%`)
          }
        }
      }

      // Handle worker errors
      worker.onerror = (error) => {
        console.error('[useWebWorker] Worker error:', error)
        setIsReady(false)
      }

      // Worker is ready
      setIsReady(true)

      if (enableLogging) {
        console.log('[useWebWorker] Worker initialized')
      }
    } catch (error) {
      console.error('[useWebWorker] Failed to initialize worker:', error)
      setIsReady(false)
    }

    return () => {
      if (workerRef.current) {
        workerRef.current.terminate()
        workerRef.current = null
        setIsReady(false)

        if (enableLogging) {
          console.log('[useWebWorker] Worker terminated')
        }
      }
    }
  }, [workerPath, enableLogging, isSupported])

  // Run a task in the worker
  const runTask = useCallback(
    <T = any>(type: string, payload: any): Promise<T> => {
      return new Promise((resolve, reject) => {
        if (!isReady || !workerRef.current) {
          reject(new Error('Worker is not ready'))
          return
        }

        // Check concurrent task limit
        const activeTasks = tasks.filter((task) => task.status === 'pending' || task.status === 'processing')

        if (activeTasks.length >= maxConcurrentTasks) {
          reject(new Error(`Maximum concurrent tasks limit reached (${maxConcurrentTasks})`))
          return
        }

        const taskId = generateTaskId()
        const task: WorkerTask = {
          id: taskId,
          type,
          payload,
          timestamp: Date.now(),
          status: 'pending',
          progress: 0
        }

        // Store resolver for this task
        taskResolvers.current.set(taskId, { resolve, reject })

        // Add task to list
        setTasks((prev) => [...prev, task])

        // Send task to worker
        workerRef.current!.postMessage({
          type,
          taskId,
          payload
        })

        // Update task status to processing
        setTimeout(() => {
          setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: 'processing' } : t)))
        }, 10)

        if (enableLogging) {
          console.log('[useWebWorker] Task started:', taskId, type)
        }
      })
    },
    [isReady, tasks, maxConcurrentTasks, enableLogging]
  )

  // Cancel a task
  const cancelTask = useCallback(
    (taskId: string) => {
      const resolver = taskResolvers.current.get(taskId)
      if (resolver) {
        resolver.reject(new Error('Task cancelled'))
        taskResolvers.current.delete(taskId)
      }

      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, status: 'failed', error: 'Cancelled' } : task))
      )

      if (enableLogging) {
        console.log('[useWebWorker] Task cancelled:', taskId)
      }
    },
    [enableLogging]
  )

  // Clear completed tasks
  const clearCompletedTasks = useCallback(() => {
    setTasks((prev) => prev.filter((task) => task.status === 'pending' || task.status === 'processing'))

    if (enableLogging) {
      console.log('[useWebWorker] Completed tasks cleared')
    }
  }, [enableLogging])

  // Get task by ID
  const getTaskById = useCallback(
    (taskId: string) => {
      return tasks.find((task) => task.id === taskId)
    },
    [tasks]
  )

  // Get tasks by status
  const getTasksByStatus = useCallback(
    (status: WorkerTask['status']) => {
      return tasks.filter((task) => task.status === status)
    },
    [tasks]
  )

  return {
    isSupported,
    isReady,
    tasks,
    runTask,
    cancelTask,
    clearCompletedTasks,
    getTaskById,
    getTasksByStatus
  }
}

// Utility function to generate unique task IDs
function generateTaskId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Pre-defined task types for type safety
export const WORKER_TASK_TYPES = {
  DATA_PROCESSING: 'DATA_PROCESSING',
  IMAGE_PROCESSING: 'IMAGE_PROCESSING',
  CALCULATION: 'CALCULATION',
  FILE_PARSING: 'FILE_PARSING',
  SORT_LARGE_DATASET: 'SORT_LARGE_DATASET',
  SEARCH_FILTER: 'SEARCH_FILTER',
  EXPORT_DATA: 'EXPORT_DATA'
} as const

export type WorkerTaskType = (typeof WORKER_TASK_TYPES)[keyof typeof WORKER_TASK_TYPES]
