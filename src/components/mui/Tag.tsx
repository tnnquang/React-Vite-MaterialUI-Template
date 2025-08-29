import { forwardRef } from 'react'

import { Chip } from './Chip'
import type { ChipProps } from './Chip'

export interface TagProps extends ChipProps {
  /** Whether the tag is removable */
  removable?: boolean
  /** Callback fired when the remove button is clicked */
  onRemove?: () => void
  /** Whether the tag is selected (for interactive tags) */
  selected?: boolean
  /** Tag category for semantic grouping */
  category?: string
}

/**
 * Enhanced Tag component built on top of Material-UI Chip
 * Provides additional styling options for flexible tagging
 */
export const Tag = forwardRef<HTMLDivElement, TagProps>(
  ({ customVariant = 'filled', removable = false, onRemove, selected = false, category, sx, ...props }, ref) => {
    const baseSx = {
      fontWeight: 500,
      borderRadius: 1.5,
      transition: 'all 0.2s ease-in-out',
      ...(selected && {
        backgroundColor: 'primary.main',
        color: 'primary.contrastText',
        '&:hover': {
          backgroundColor: 'primary.dark'
        }
      })
    }

    const chipProps: ChipProps & { 'data-category'?: string } = {
      ref,
      customVariant,
      sx: sx ? { ...baseSx, ...sx } : baseSx,
      ...props
    }

    if (category) {
      chipProps['data-category'] = category
    }

    if (removable && onRemove) {
      chipProps.onDelete = onRemove
    }

    return <Chip {...chipProps} />
  }
)

Tag.displayName = 'Tag'

export default Tag
