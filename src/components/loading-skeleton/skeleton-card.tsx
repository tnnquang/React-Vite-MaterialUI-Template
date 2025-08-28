import { Box, Card, CardContent, Skeleton } from '@/components/mui'

interface SkeletonCardProps {
  hasAvatar?: boolean
  hasImage?: boolean
  lines?: number
  width?: string | number
  height?: string | number
  className?: string
}

/**
 * SkeletonCard Component
 * A skeleton loading component for card layouts
 * Supports avatar, image, and multiple text lines
 */
export function SkeletonCard({
  hasAvatar = false,
  hasImage = false,
  lines = 3,
  width = '100%',
  height = 'auto',
  className
}: SkeletonCardProps) {
  return (
    <Card {...(className && { className })} sx={{ width, height }}>
      <CardContent>
        {hasImage && <Skeleton variant='rectangular' width='100%' height={200} sx={{ mb: 2 }} />}

        {hasAvatar && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Skeleton variant='circular' width={40} height={40} sx={{ mr: 2 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton variant='text' width='60%' height={20} />
              <Skeleton variant='text' width='40%' height={16} />
            </Box>
          </Box>
        )}

        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            variant='text'
            width={index === lines - 1 ? '80%' : '100%'}
            height={20}
            sx={{ mb: 1 }}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export default SkeletonCard
