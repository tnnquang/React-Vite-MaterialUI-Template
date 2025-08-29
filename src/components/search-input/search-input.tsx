import { useEffect, useState } from 'react'

import { IconButton, InputAdornment, TextField } from '@/components/mui'

import { MdClose, MdSearch } from '@/components/icons'

interface SearchInputProps {
  value?: string
  placeholder?: string
  onSearch: (value: string) => void
  onClear?: () => void
  debounceMs?: number
  className?: string
  fullWidth?: boolean
  size?: 'small' | 'medium'
}

/**
 * SearchInput Component
 * A search input with debounce functionality and clear button
 * Automatically triggers search after specified delay
 */
export function SearchInput({
  value = '',
  placeholder = 'Search...',
  onSearch,
  onClear,
  debounceMs = 300,
  className,
  fullWidth = true,
  size = 'medium'
}: SearchInputProps) {
  const [searchValue, setSearchValue] = useState(value)

  useEffect(() => {
    setSearchValue(value)
  }, [value])

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchValue)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [searchValue, debounceMs, onSearch])

  const handleClear = () => {
    setSearchValue('')
    onClear?.()
  }

  return (
    <TextField
      {...(className && { className })}
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      placeholder={placeholder}
      fullWidth={fullWidth}
      size={size}
      variant='outlined'
      InputProps={{
        startAdornment: (
          <InputAdornment position='start'>
            <MdSearch size={20} style={{ color: 'rgba(0, 0, 0, 0.54)' }} />
          </InputAdornment>
        ),
        endAdornment: searchValue && (
          <InputAdornment position='end'>
            <IconButton onClick={handleClear} customSize='small'>
              <MdClose size={16} />
            </IconButton>
          </InputAdornment>
        )
      }}
    />
  )
}

export default SearchInput
