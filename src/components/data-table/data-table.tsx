import type { ReactNode } from 'react'

import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from '@/components/mui'
import { Paper } from '@/components/mui'

import { EmptyState } from '../empty-state/empty-state'
import { SkeletonTable } from '../loading-skeleton/skeleton-table'

export interface DataTableColumn<T = Record<string, unknown>> {
  key: string
  label: string
  width?: string | number
  align?: 'left' | 'right' | 'center'
  render?: (value: unknown, row: T, index: number) => ReactNode
  sortable?: boolean
}

export interface DataTableProps<T = Record<string, unknown>> {
  columns: DataTableColumn<T>[]
  data: T[]
  loading?: boolean
  error?: string
  emptyMessage?: string
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (selectedIds: string[]) => void
  getRowId?: (row: T) => string
  pagination?: {
    page: number
    rowsPerPage: number
    total: number
    onPageChange: (page: number) => void
    onRowsPerPageChange: (rowsPerPage: number) => void
  }
  className?: string
}

/**
 * DataTable Component
 * A feature-rich data table with pagination, selection, loading states
 * Supports custom cell rendering and empty states
 */
export function DataTable<T = Record<string, unknown>>({
  columns,
  data,
  loading = false,
  error,
  emptyMessage = 'No data available',
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  getRowId = (row: T) => (row as Record<string, unknown>).id as string,
  pagination,
  className
}: DataTableProps<T>) {
  const handleSelectAll = (checked: boolean) => {
    if (!onSelectionChange) return

    if (checked) {
      const allIds = data.map(getRowId)
      onSelectionChange(allIds)
    } else {
      onSelectionChange([])
    }
  }

  const handleSelectRow = (rowId: string, checked: boolean) => {
    if (!onSelectionChange) return

    if (checked) {
      onSelectionChange([...selectedIds, rowId])
    } else {
      onSelectionChange(selectedIds.filter((id) => id !== rowId))
    }
  }

  const isAllSelected = data.length > 0 && selectedIds.length === data.length
  const isIndeterminate = selectedIds.length > 0 && selectedIds.length < data.length

  if (loading) {
    return (
      <Paper {...(className && { className })}>
        <SkeletonTable rows={5} columns={columns.length + (selectable ? 1 : 0)} />
      </Paper>
    )
  }

  if (error) {
    return (
      <Paper {...(className && { className })}>
        <EmptyState title='Error loading data' description={error} />
      </Paper>
    )
  }

  return (
    <Paper {...(className && { className })}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding='checkbox'>
                  <Checkbox
                    checked={isAllSelected}
                    indeterminate={isIndeterminate}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell key={column.key} {...(column.align && { align: column.align })} sx={{ width: column.width }}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + (selectable ? 1 : 0)} sx={{ p: 0 }}>
                  <EmptyState title={emptyMessage} />
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, index) => {
                const rowId = getRowId(row)
                const isSelected = selectedIds.includes(rowId)

                return (
                  <TableRow key={rowId} selected={isSelected}>
                    {selectable && (
                      <TableCell padding='checkbox'>
                        <Checkbox checked={isSelected} onChange={(e) => handleSelectRow(rowId, e.target.checked)} />
                      </TableCell>
                    )}
                    {columns.map((column) => {
                      const value = (row as Record<string, unknown>)[column.key]
                      const content = column.render ? column.render(value, row, index) : value

                      return (
                        <TableCell key={column.key} {...(column.align && { align: column.align })}>
                          {content as ReactNode}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {pagination && (
        <TablePagination
          component='div'
          count={pagination.total}
          page={pagination.page}
          rowsPerPage={pagination.rowsPerPage}
          onPageChange={(_, page) => pagination.onPageChange(page)}
          onRowsPerPageChange={(e) => pagination.onRowsPerPageChange(parseInt(e.target.value, 10))}
        />
      )}
    </Paper>
  )
}

export default DataTable
