import { useState } from 'react'

import { Box, Stack } from '@/components/mui'
import { Button, Paper, Typography } from '@/components/mui'

import { MdInbox } from '@/components/icons'

import { ConfirmationDialog } from '../confirmation-dialog/confirmation-dialog'
import { DataTable } from '../data-table/data-table'
import type { DataTableColumn } from '../data-table/data-table'
import { EmptyState } from '../empty-state/empty-state'
import { LoadingOverlay } from '../loading-overlay/loading-overlay'
import { SkeletonCard } from '../loading-skeleton/skeleton-card'
import { SkeletonList } from '../loading-skeleton/skeleton-list'
import { SkeletonTable } from '../loading-skeleton/skeleton-table'
import { SearchInput } from '../search-input/search-input'

interface SampleData {
  id: number
  name: string
  email: string
  status: 'active' | 'inactive'
}

/**
 * DemoShowcase Component
 * Demonstrates all common UI components
 * Used for testing and showcasing component functionality
 */
export function DemoShowcase() {
  const [loading, setLoading] = useState(false)
  const [showDialog, setShowDialog] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const sampleData: SampleData[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'active' }
  ]

  const columns: DataTableColumn<SampleData>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (value: unknown) => <span style={{ color: value === 'active' ? 'green' : 'red' }}>{value as string}</span>
    }
  ]

  const handleSearch = (value: string) => {
    setSearchValue(value)
    console.log('Search:', value)
  }

  const handleLoadingDemo = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 3000)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h4' sx={{ mb: 4 }}>
        Common UI Components Demo
      </Typography>

      <Stack spacing={3}>
        {/* Loading Skeletons */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Loading Skeletons
          </Typography>
          <Stack spacing={2}>
            <SkeletonCard hasAvatar hasImage lines={2} />
            <SkeletonTable rows={3} columns={3} />
            <SkeletonList items={3} hasAvatar hasAction />
          </Stack>
        </Paper>

        {/* Empty State */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Empty State
          </Typography>
          <EmptyState
            title='No items found'
            description='Try adjusting your search criteria or add some items to get started.'
            icon={<MdInbox size={48} style={{ color: 'rgba(0, 0, 0, 0.3)' }} />}
            action={{
              label: 'Add Item',
              onClick: () => console.log('Add item clicked')
            }}
          />
        </Paper>

        {/* Search Input */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Search Input
          </Typography>
          <SearchInput
            value={searchValue}
            onSearch={handleSearch}
            onClear={() => setSearchValue('')}
            placeholder='Search items...'
          />
        </Paper>

        {/* Loading Overlay */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Loading Overlay
          </Typography>
          <LoadingOverlay loading={loading} message='Loading data...'>
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography>Content under overlay</Typography>
              <Button onClick={handleLoadingDemo} disabled={loading} sx={{ mt: 2 }}>
                Start Loading Demo
              </Button>
            </Box>
          </LoadingOverlay>
        </Paper>

        {/* Data Table */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Data Table
          </Typography>
          <DataTable columns={columns} data={sampleData} />
        </Paper>

        {/* Confirmation Dialog */}
        <Paper sx={{ p: 2 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Confirmation Dialog
          </Typography>
          <Button onClick={() => setShowDialog(true)}>Show Confirmation Dialog</Button>
          <ConfirmationDialog
            open={showDialog}
            title='Delete Item'
            message='Are you sure you want to delete this item? This action cannot be undone.'
            confirmText='Delete'
            severity='error'
            onConfirm={() => {
              console.log('Confirmed')
              setShowDialog(false)
            }}
            onCancel={() => setShowDialog(false)}
          />
        </Paper>
      </Stack>
    </Box>
  )
}

export default DemoShowcase
