import type { ReactNode } from 'react'

import {
  Table as MuiTable,
  TableBody as MuiTableBody,
  TableCell as MuiTableCell,
  TableContainer as MuiTableContainer,
  TableHead as MuiTableHead,
  TablePagination as MuiTablePagination,
  TableRow as MuiTableRow,
  TableSortLabel as MuiTableSortLabel,
  Paper,
  Tooltip
} from '@mui/material'
import type {
  TableBodyProps as MuiTableBodyProps,
  TableCellProps as MuiTableCellProps,
  TableContainerProps as MuiTableContainerProps,
  TableHeadProps as MuiTableHeadProps,
  TablePaginationProps as MuiTablePaginationProps,
  TableProps as MuiTableProps,
  TableRowProps as MuiTableRowProps,
  TableSortLabelProps as MuiTableSortLabelProps
} from '@mui/material'
import { styled } from '@mui/material/styles'

// Extended Table props interface
export interface TableProps extends MuiTableProps {
  /**
   * Enable zebra striping for better readability
   */
  striped?: boolean
  /**
   * Enable hover effect on rows
   */
  hoverable?: boolean
  /**
   * Table density variant
   */
  density?: 'comfortable' | 'compact' | 'standard'
  /**
   * Enable selection functionality
   */
  selectable?: boolean
  /**
   * Custom table variants
   */
  variant?: 'default' | 'bordered' | 'borderless' | 'elevated'
}

// Extended TableContainer props interface
export interface TableContainerProps extends MuiTableContainerProps {
  /**
   * Maximum height with sticky header
   */
  maxHeight?: number | string
  /**
   * Enable sticky header
   */
  stickyHeader?: boolean
  /**
   * Custom container variants
   */
  variant?: 'paper' | 'transparent' | 'bordered'
}

// Extended TableCell props interface
export interface TableCellProps extends Omit<MuiTableCellProps, 'variant'> {
  /**
   * Enable sorting functionality
   */
  sortable?: boolean
  /**
   * Sort direction
   */
  sortDirection?: 'asc' | 'desc' | false
  /**
   * Custom cell variants
   */
  variant?: 'default' | 'header' | 'data' | 'numeric' | 'action'
  /**
   * Enable cell truncation with tooltip
   */
  truncate?: boolean
}

// Extended TableRow props interface
export interface TableRowProps extends MuiTableRowProps {
  /**
   * Row selection state
   */
  selected?: boolean
  /**
   * Row click handler
   */
  onRowClick?: () => void
  /**
   * Custom row variants
   */
  variant?: 'default' | 'clickable' | 'disabled'
}

// Styled Table component
const StyledTable = styled(MuiTable, {
  shouldForwardProp: (prop) => !['striped', 'hoverable', 'density', 'selectable', 'variant'].includes(prop as string)
})<TableProps>(({ theme, striped, hoverable, density, variant }) => ({
  ...(variant === 'bordered' && {
    border: `1px solid ${theme.palette.divider}`,
    '& .MuiTableCell-root': {
      borderRight: `1px solid ${theme.palette.divider}`,
      '&:last-child': {
        borderRight: 'none'
      }
    }
  }),
  ...(variant === 'borderless' && {
    '& .MuiTableCell-root': {
      border: 'none'
    }
  }),
  ...(variant === 'elevated' && {
    boxShadow: theme.shadows[2],
    borderRadius: theme.shape.borderRadius
  }),
  ...(density === 'compact' && {
    '& .MuiTableCell-root': {
      padding: '4px 8px'
    }
  }),
  ...(density === 'comfortable' && {
    '& .MuiTableCell-root': {
      padding: '12px 16px'
    }
  }),
  ...(striped && {
    '& .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover
    }
  }),
  ...(hoverable && {
    '& .MuiTableBody-root .MuiTableRow-root:hover': {
      backgroundColor: theme.palette.action.hover
    }
  })
}))

// Styled TableContainer component
const StyledTableContainer = styled(MuiTableContainer, {
  shouldForwardProp: (prop) => !['maxHeight', 'stickyHeader', 'variant'].includes(prop as string)
})<TableContainerProps>(({ theme, maxHeight, stickyHeader, variant }) => ({
  ...(maxHeight && {
    maxHeight,
    overflow: 'auto'
  }),
  ...(stickyHeader && {
    '& .MuiTableHead-root .MuiTableCell-root': {
      position: 'sticky',
      top: 0,
      backgroundColor: theme.palette.background.paper,
      zIndex: 1
    }
  }),
  ...(variant === 'transparent' && {
    backgroundColor: 'transparent',
    boxShadow: 'none'
  }),
  ...(variant === 'bordered' && {
    border: `1px solid ${theme.palette.divider}`
  }),
  ...(variant === 'paper' && {
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1]
  })
}))

// Styled TableCell component
const StyledTableCell = styled(MuiTableCell, {
  shouldForwardProp: (prop) => !['sortable', 'sortDirection', 'variant', 'truncate'].includes(prop as string)
})<TableCellProps>(({ theme, variant, truncate }) => ({
  ...(variant === 'header' && {
    fontWeight: theme.typography.fontWeightMedium,
    backgroundColor: theme.palette.grey[50]
  }),
  ...(variant === 'numeric' && {
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums'
  }),
  ...(variant === 'action' && {
    width: 'auto',
    whiteSpace: 'nowrap'
  }),
  ...(truncate && {
    maxWidth: 200,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  })
}))

// Styled TableRow component
const StyledTableRow = styled(MuiTableRow, {
  shouldForwardProp: (prop) => !['selected', 'onRowClick', 'variant'].includes(prop as string)
})<TableRowProps>(({ theme, selected, onRowClick, variant }) => ({
  ...(variant === 'clickable' && {
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.action.hover
    }
  }),
  ...(variant === 'disabled' && {
    opacity: 0.5,
    pointerEvents: 'none'
  }),
  ...(selected && {
    backgroundColor: theme.palette.action.selected
  }),
  ...(onRowClick && {
    cursor: 'pointer'
  })
}))

// Table component
export function Table(props: TableProps): ReactNode {
  const {
    children,
    striped = false,
    hoverable = false,
    density = 'standard',
    selectable = false,
    variant = 'default',
    ...muiProps
  } = props

  return (
    <StyledTable
      striped={striped}
      hoverable={hoverable}
      density={density}
      selectable={selectable}
      variant={variant}
      {...muiProps}
    >
      {children}
    </StyledTable>
  )
}

// TableContainer component
export function TableContainer(props: TableContainerProps): ReactNode {
  const { children, maxHeight, stickyHeader = false, variant = 'paper', component = Paper, ...muiProps } = props

  return (
    <StyledTableContainer
      component={variant === 'transparent' ? 'div' : component}
      {...(maxHeight && { maxHeight })}
      stickyHeader={stickyHeader}
      variant={variant}
      {...muiProps}
    >
      {children}
    </StyledTableContainer>
  )
}

// TableHead component
export function TableHead(props: MuiTableHeadProps): ReactNode {
  return <MuiTableHead {...props} />
}

// TableBody component
export function TableBody(props: MuiTableBodyProps): ReactNode {
  return <MuiTableBody {...props} />
}

// TableCell component
export function TableCell(props: TableCellProps): ReactNode {
  const { children, sortable = false, sortDirection = false, truncate = false, onClick, variant, ...muiProps } = props

  const cellContent =
    truncate && typeof children === 'string' ? (
      <Tooltip title={children}>
        <span>{children}</span>
      </Tooltip>
    ) : (
      children
    )

  if (sortable) {
    return (
      <StyledTableCell
        // @ts-expect-error - Custom variant prop for styling only
        variant={variant}
        truncate={truncate}
        {...muiProps}
      >
        <MuiTableSortLabel active={sortDirection !== false} direction={sortDirection || 'asc'} onClick={onClick}>
          {cellContent}
        </MuiTableSortLabel>
      </StyledTableCell>
    )
  }

  return (
    <StyledTableCell
      {...muiProps}
      // @ts-expect-error - Custom variant prop for styling only
      variant={variant}
      truncate={truncate}
      onClick={onClick}
    >
      {cellContent}
    </StyledTableCell>
  )
}

// TableRow component
export function TableRow(props: TableRowProps): ReactNode {
  const { children, selected = false, onRowClick, variant = 'default', onClick, ...muiProps } = props

  const handleClick = onRowClick || onClick

  return (
    <StyledTableRow
      selected={selected}
      {...(onRowClick && { onRowClick })}
      variant={variant}
      onClick={handleClick}
      {...muiProps}
    >
      {children}
    </StyledTableRow>
  )
}

// TablePagination component
export function TablePagination(props: MuiTablePaginationProps): ReactNode {
  return <MuiTablePagination {...props} />
}

// Export types
export type {
  MuiTableBodyProps as TableBodyProps,
  MuiTableHeadProps as TableHeadProps,
  MuiTablePaginationProps as TablePaginationProps,
  MuiTableSortLabelProps as TableSortLabelProps
}
