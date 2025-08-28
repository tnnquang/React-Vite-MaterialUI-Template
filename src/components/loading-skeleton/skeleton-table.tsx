import { Box, Skeleton } from '@/components/mui'

interface SkeletonTableProps {
  rows?: number
  columns?: number
  hasHeader?: boolean
  className?: string
}

/**
 * SkeletonTable Component
 * A skeleton loading component for table layouts
 * Supports configurable rows, columns, and header
 */
export function SkeletonTable({ rows = 5, columns = 4, hasHeader = true, className }: SkeletonTableProps) {
  return (
    <Box {...(className && { className })} sx={{ width: '100%' }}>
      {hasHeader && (
        <Box sx={{ display: 'flex', gap: 2, mb: 2, p: 1 }}>
          {Array.from({ length: columns }).map((_, index) => (
            <Skeleton key={`header-${index}`} variant='text' width='100%' height={24} sx={{ fontWeight: 'bold' }} />
          ))}
        </Box>
      )}

      {Array.from({ length: rows }).map((_, rowIndex) => (
        <Box key={`row-${rowIndex}`} sx={{ display: 'flex', gap: 2, mb: 1, p: 1 }}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={`cell-${rowIndex}-${colIndex}`} variant='text' width='100%' height={20} />
          ))}
        </Box>
      ))}
    </Box>
  )
}

export default SkeletonTable
