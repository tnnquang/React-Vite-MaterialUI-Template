import type { ReactNode } from 'react'

import { Box } from '@/components/mui'
import { Typography } from '@/components/mui'
import { Button } from '@/components/mui'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

/**
 * EmptyState Component
 * Displays when there's no data to show
 * Supports custom icon, title, description, and action button
 */
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <Box
      {...(className && { className })}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 4,
        minHeight: 200
      }}
    >
      {icon && <Box sx={{ mb: 2, opacity: 0.6 }}>{icon}</Box>}

      <Typography variant='h6' sx={{ mb: 1, fontWeight: 'medium' }}>
        {title}
      </Typography>

      {description && (
        <Typography variant='body2' color='text.secondary' sx={{ mb: 3, maxWidth: 400 }}>
          {description}
        </Typography>
      )}

      {action && (
        <Button variant='contained' onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </Box>
  )
}

export default EmptyState
