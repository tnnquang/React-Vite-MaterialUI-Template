import { Box, Skeleton } from '@/components/mui'

interface SkeletonListProps {
  items?: number
  hasAvatar?: boolean
  hasAction?: boolean
  className?: string
}

/**
 * SkeletonList Component
 * A skeleton loading component for list layouts
 * Supports avatar and action button placeholders
 */
export function SkeletonList({ items = 5, hasAvatar = true, hasAction = false, className }: SkeletonListProps) {
  return (
    <Box {...(className && { className })} sx={{ width: '100%' }}>
      {Array.from({ length: items }).map((_, index) => (
        <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 2, p: 1 }}>
          {hasAvatar && <Skeleton variant='circular' width={48} height={48} sx={{ mr: 2 }} />}

          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant='text' width='70%' height={20} sx={{ mb: 0.5 }} />
            <Skeleton variant='text' width='50%' height={16} />
          </Box>

          {hasAction && <Skeleton variant='rectangular' width={80} height={32} sx={{ ml: 2 }} />}
        </Box>
      ))}
    </Box>
  )
}

export default SkeletonList
