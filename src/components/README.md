# Common UI Components

This directory contains reusable UI components with kebab-case naming convention. All components use the wrapped Material-UI components from `@/components/mui` and follow the project's import conventions using the `@/` prefix.

## Components Overview

### 📋 Loading Components

#### `loading-skeleton/`

- **`skeleton-card.tsx`** - Card skeleton with optional avatar, image, and text lines
- **`skeleton-table.tsx`** - Table skeleton with configurable rows and columns
- **`skeleton-list.tsx`** - List skeleton with avatar and action placeholders

#### `loading-overlay/`

- **`loading-overlay.tsx`** - Overlay component with loading spinner for content areas

### 🎯 State Components

#### `empty-state/`

- **`empty-state.tsx`** - Empty state component with icon, title, description, and action button

#### `error-boundary/`

- **`error-boundary.tsx`** - Error boundary class component for catching and displaying errors

### 🔧 Interactive Components

#### `search-input/`

- **`search-input.tsx`** - Search input with debouncing, clear functionality, and loading states

#### `data-table/`

- **`data-table.tsx`** - Reusable data table with sorting, selection, and custom rendering

#### `confirmation-dialog/`

- **`confirmation-dialog.tsx`** - Confirmation dialog with different severity levels

### 🎨 MUI Wrapper Components

#### `mui/`

Contains wrapped Material-UI components with enhanced functionality and consistent styling.

## Usage Examples

### SkeletonCard

```tsx
import { SkeletonCard } from '@/components/loading-skeleton'

;<SkeletonCard hasAvatar hasImage lines={3} />
```

### EmptyState

```tsx
import { EmptyState } from '@/components/empty-state'

;<EmptyState
  title='No items found'
  description='Add some items to get started'
  icon='📭'
  action={{
    label: 'Add Item',
    onClick: () => console.log('Add clicked')
  }}
/>
```

### SearchInput

```tsx
import { SearchInput } from '@/components/search-input'

;<SearchInput onSearch={(value) => console.log('Search:', value)} placeholder='Search items...' debounceMs={300} />
```

### DataTable

```tsx
import { DataTable } from '@/components/data-table'
import type { DataTableColumn } from '@/components/data-table'

const columns: DataTableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  {
    key: 'status',
    label: 'Status',
    render: (value) => <span style={{ color: value === 'active' ? 'green' : 'red' }}>{value}</span>
  }
]

<DataTable columns={columns} data={data} />
```

### LoadingOverlay

```tsx
import { LoadingOverlay } from '@/components/loading-overlay'

;<LoadingOverlay loading={isLoading} message='Loading data...'>
  <YourContent />
</LoadingOverlay>
```

### ConfirmationDialog

```tsx
import { ConfirmationDialog } from '@/components/confirmation-dialog'

;<ConfirmationDialog
  open={showDialog}
  title='Delete Item'
  message='Are you sure you want to delete this item?'
  severity='error'
  onConfirm={() => handleDelete()}
  onCancel={() => setShowDialog(false)}
/>
```

## Key Features

✅ **Consistent Naming**: All components use kebab-case for files/folders  
✅ **Function Declarations**: Components use function declarations as preferred  
✅ **Wrapped Imports**: Uses wrapped Material-UI components from `@/components/mui`  
✅ **@ Prefix**: All internal imports use `@/` prefix  
✅ **TypeScript**: Full TypeScript support with exported types  
✅ **JSDoc Comments**: All components have descriptive documentation  
✅ **Customizable**: Flexible props for different use cases  
✅ **Accessible**: Following Material-UI accessibility guidelines

## Demo Component

Use the `DemoShowcase` component to see all components in action:

```tsx
import { DemoShowcase } from '@/components/demo-showcase'

;<DemoShowcase />
```

## Import Patterns

### Individual Components

```tsx
import { SkeletonCard } from '@/components/loading-skeleton'
import { EmptyState } from '@/components/empty-state'
```

### Multiple Components

```tsx
import { SkeletonCard, SkeletonTable, SkeletonList } from '@/components/loading-skeleton'
```

### All Components

```tsx
import * from '@/components'
```

## Architecture

- Each component folder contains an `index.ts` for clean exports
- Components are designed to be composable and reusable
- All styling uses Material-UI's `sx` prop for consistency
- Error handling and loading states are built into components
- TypeScript interfaces are exported for type safety
