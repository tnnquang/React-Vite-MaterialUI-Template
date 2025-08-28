import type { ReactNode } from 'react'

import {
  Box,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Chip,
  Divider,
  Card as MuiCard,
  Skeleton,
  Typography
} from '@mui/material'
import type { CardProps as MuiCardProps } from '@mui/material'
import { styled } from '@mui/material/styles'

// Extended props interface
export interface CardProps extends Omit<MuiCardProps, 'content'> {
  /**
   * Custom card variants
   */
  customVariant?: 'elevated' | 'outlined' | 'filled' | 'interactive' | 'product' | 'profile' | 'stat' | 'media'
  /**
   * Card header props
   */
  cardTitle?: React.ReactNode
  subtitle?: React.ReactNode
  avatar?: React.ReactNode
  headerAction?: React.ReactNode
  /**
   * Card media props
   */
  image?: string
  imageHeight?: number | string
  imageAlt?: string
  /**
   * Card content
   */
  content?: React.ReactNode
  /**
   * Card actions
   */
  actions?: React.ReactNode
  actionAlignment?: 'left' | 'center' | 'right' | 'between'
  /**
   * Loading state
   */
  loading?: boolean
  /**
   * Hover effects
   */
  hoverable?: boolean
  hoverElevation?: number
  /**
   * Status indicator
   */
  status?: 'success' | 'warning' | 'error' | 'info'
  statusPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  /**
   * Tags/chips
   */
  tags?: Array<{ label: string; color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' }>
  /**
   * Card size
   */
  size?: 'small' | 'medium' | 'large'
  /**
   * Disable padding
   */
  disablePadding?: boolean
  /**
   * Show dividers
   */
  showDividers?: boolean
  /**
   * Click handler for interactive cards
   */
  onCardClick?: () => void
}

// Styled components
const StyledCard = styled(MuiCard)<CardProps>(
  ({ theme, customVariant, hoverable, hoverElevation = 8, size = 'medium', onCardClick }) => ({
    position: 'relative',
    transition: theme.transitions.create(['box-shadow', 'transform'], {
      duration: theme.transitions.duration.short
    }),

    // Size variants
    ...(size === 'small' && {
      maxWidth: 280
    }),
    ...(size === 'medium' && {
      maxWidth: 345
    }),
    ...(size === 'large' && {
      maxWidth: 500
    }),

    // Custom variants
    ...(customVariant === 'elevated' && {
      boxShadow: theme.shadows[4]
    }),
    ...(customVariant === 'outlined' && {
      border: `2px solid ${theme.palette.divider}`,
      boxShadow: 'none'
    }),
    ...(customVariant === 'filled' && {
      backgroundColor: theme.palette.grey[50],
      boxShadow: 'none'
    }),
    ...(customVariant === 'interactive' && {
      cursor: 'pointer',
      '&:hover': {
        boxShadow: theme.shadows[hoverElevation],
        transform: 'translateY(-4px)'
      }
    }),
    ...(customVariant === 'product' && {
      '& .MuiCardMedia-root': {
        transition: theme.transitions.create('transform')
      },
      '&:hover .MuiCardMedia-root': {
        transform: 'scale(1.05)'
      }
    }),
    ...(customVariant === 'profile' && {
      textAlign: 'center',
      '& .MuiAvatar-root': {
        width: 80,
        height: 80,
        margin: '0 auto'
      }
    }),
    ...(customVariant === 'stat' && {
      padding: theme.spacing(3),
      textAlign: 'center',
      background: `linear-gradient(135deg, ${theme.palette.primary.light}20 0%, ${theme.palette.primary.main}20 100%)`
    }),

    // Hoverable effect
    ...(hoverable && {
      cursor: onCardClick ? 'pointer' : 'default',
      '&:hover': {
        boxShadow: theme.shadows[hoverElevation],
        transform: 'translateY(-2px)'
      }
    }),

    // Click handler
    ...(onCardClick && {
      cursor: 'pointer'
    })
  })
)

const StatusIndicator = styled(Box)<{ status: string; statusPosition: string }>(({ theme, status, statusPosition }) => {
  const getColor = () => {
    switch (status) {
      case 'success':
        return theme.palette.success.main
      case 'warning':
        return theme.palette.warning.main
      case 'error':
        return theme.palette.error.main
      case 'info':
        return theme.palette.info.main
      default:
        return theme.palette.primary.main
    }
  }

  const getPosition = () => {
    switch (statusPosition) {
      case 'top-left':
        return { top: 8, left: 8 }
      case 'top-right':
        return { top: 8, right: 8 }
      case 'bottom-left':
        return { bottom: 8, left: 8 }
      case 'bottom-right':
        return { bottom: 8, right: 8 }
      default:
        return { top: 8, right: 8 }
    }
  }

  return {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: '50%',
    backgroundColor: getColor(),
    zIndex: 1,
    ...getPosition()
  }
})

const TagsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(0.5),
  marginTop: theme.spacing(1)
}))

const ActionsContainer = styled(CardActions)<{ actionAlignment: string }>(({ actionAlignment }) => ({
  ...(actionAlignment === 'center' && {
    justifyContent: 'center'
  }),
  ...(actionAlignment === 'right' && {
    justifyContent: 'flex-end'
  }),
  ...(actionAlignment === 'between' && {
    justifyContent: 'space-between'
  })
}))

/**
 * Custom Card component wrapper for Material-UI Card
 * Provides additional features like status indicators, tags, loading state, and custom variants
 */
export function Card({
  children,
  customVariant,
  cardTitle,
  subtitle,
  avatar,
  headerAction,
  image,
  imageHeight = 200,
  imageAlt,
  content,
  actions,
  actionAlignment = 'left',
  loading = false,
  hoverable = false,
  hoverElevation = 8,
  status,
  statusPosition = 'top-right',
  tags,
  size = 'medium',
  disablePadding = false,
  showDividers = false,
  onCardClick,
  ...props
}: CardProps): ReactNode {
  // Loading skeleton
  if (loading) {
    return (
      <StyledCard {...props} {...(customVariant && { customVariant })} {...(size && { size })}>
        {image && <Skeleton variant='rectangular' height={imageHeight} />}
        {(cardTitle || subtitle || avatar) && (
          <CardHeader
            avatar={avatar && <Skeleton variant='circular' width={40} height={40} />}
            title={cardTitle && <Skeleton variant='text' width='60%' />}
            subheader={subtitle && <Skeleton variant='text' width='40%' />}
            action={headerAction && <Skeleton variant='rectangular' width={24} height={24} />}
          />
        )}
        <CardContent>
          <Skeleton variant='text' />
          <Skeleton variant='text' />
          <Skeleton variant='text' width='60%' />
        </CardContent>
        {actions && (
          <CardActions>
            <Skeleton variant='rectangular' width={80} height={36} />
            <Skeleton variant='rectangular' width={80} height={36} />
          </CardActions>
        )}
      </StyledCard>
    )
  }

  return (
    <StyledCard
      {...props}
      {...(customVariant && { customVariant })}
      {...(hoverable && { hoverable })}
      {...(hoverElevation && { hoverElevation })}
      {...(size && { size })}
      {...(onCardClick && { onCardClick })}
      onClick={onCardClick}
    >
      {/* Status indicator */}
      {status && <StatusIndicator status={status} statusPosition={statusPosition} />}

      {/* Media */}
      {image && <CardMedia component='img' height={imageHeight} image={image} alt={imageAlt} />}

      {/* Header */}
      {(cardTitle || subtitle || avatar || headerAction) && (
        <>
          <CardHeader
            avatar={avatar}
            action={headerAction}
            title={
              typeof cardTitle === 'string' ? (
                <Typography variant='h6' component='h2'>
                  {cardTitle}
                </Typography>
              ) : (
                cardTitle
              )
            }
            subheader={
              typeof subtitle === 'string' ? (
                <Typography variant='body2' color='text.secondary'>
                  {subtitle}
                </Typography>
              ) : (
                subtitle
              )
            }
          />
          {showDividers && <Divider />}
        </>
      )}

      {/* Content */}
      {(content || tags || children) && (
        <CardContent {...(disablePadding && { sx: { padding: 0, '&:last-child': { paddingBottom: 0 } } })}>
          {content}
          {children}

          {/* Tags */}
          {tags && tags.length > 0 && (
            <TagsContainer>
              {tags.map((tag, index) => (
                <Chip key={index} label={tag.label} size='small' color={tag.color || 'primary'} variant='outlined' />
              ))}
            </TagsContainer>
          )}
        </CardContent>
      )}

      {showDividers && (content || children || tags) && actions && <Divider />}

      {/* Actions */}
      {actions && <ActionsContainer actionAlignment={actionAlignment}>{actions}</ActionsContainer>}
    </StyledCard>
  )
}

Card.displayName = 'Card'

// Re-export CardContent for convenience
export { CardContent }
export type { CardContentProps } from '@mui/material'

export default Card
