/**
 * Optimized icons export
 * This file re-exports only the icons we need from react-icons
 * to avoid bundling the entire icon library
 */
// Material Design Icons
import {
  MdAdd,
  MdArrowBack,
  MdArrowForward,
  MdCancel,
  MdCheck,
  MdChevronLeft,
  MdChevronRight,
  MdClose,
  MdContentCopy,
  MdDelete,
  MdDownload,
  MdEdit,
  MdError,
  MdExpandLess,
  MdExpandMore,
  MdHome,
  MdInbox,
  MdInfo,
  MdMenu,
  MdMoreVert,
  MdNotifications,
  MdPerson,
  MdPrint,
  MdRefresh,
  MdSave,
  MdSearch,
  MdSettings,
  MdShare,
  MdUpload,
  MdVisibility,
  MdVisibilityOff,
  MdWarning
} from 'react-icons/md'

// Type for icon component
export type IconComponent = React.ComponentType<{
  size?: string | number
  color?: string
  style?: React.CSSProperties
  className?: string
}>

// Re-export icons individually
export {
  MdSearch,
  MdClose,
  MdInbox,
  MdHome,
  MdSettings,
  MdPerson,
  MdNotifications,
  MdMenu,
  MdMoreVert,
  MdAdd,
  MdEdit,
  MdDelete,
  MdCheck,
  MdCancel,
  MdWarning,
  MdError,
  MdInfo,
  MdExpandMore,
  MdExpandLess,
  MdChevronLeft,
  MdChevronRight,
  MdArrowBack,
  MdArrowForward,
  MdRefresh,
  MdDownload,
  MdUpload,
  MdPrint,
  MdShare,
  MdSave,
  MdContentCopy,
  MdVisibility,
  MdVisibilityOff
}

// Re-export as object for easier access
export const Icons = {
  Search: MdSearch,
  Close: MdClose,
  Inbox: MdInbox,
  Home: MdHome,
  Settings: MdSettings,
  Person: MdPerson,
  Notifications: MdNotifications,
  Menu: MdMenu,
  MoreVert: MdMoreVert,
  Add: MdAdd,
  Edit: MdEdit,
  Delete: MdDelete,
  Check: MdCheck,
  Cancel: MdCancel,
  Warning: MdWarning,
  Error: MdError,
  Info: MdInfo,
  ExpandMore: MdExpandMore,
  ExpandLess: MdExpandLess,
  ChevronLeft: MdChevronLeft,
  ChevronRight: MdChevronRight,
  ArrowBack: MdArrowBack,
  ArrowForward: MdArrowForward,
  Refresh: MdRefresh,
  Download: MdDownload,
  Upload: MdUpload,
  Print: MdPrint,
  Share: MdShare,
  Save: MdSave,
  Copy: MdContentCopy,
  Visibility: MdVisibility,
  VisibilityOff: MdVisibilityOff
} as const

export default Icons
