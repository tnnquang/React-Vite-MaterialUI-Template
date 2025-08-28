import {
  AppBar as MuiAppBar,
  type AppBarProps as MuiAppBarProps,
  Container as MuiContainer,
  type ContainerProps as MuiContainerProps,
  Stack as MuiStack,
  type StackProps as MuiStackProps,
  Toolbar as MuiToolbar,
  type ToolbarProps as MuiToolbarProps
} from '@mui/material'

// Container
export type ContainerProps = MuiContainerProps
export function Container(props: ContainerProps) {
  return <MuiContainer {...props} />
}

// Stack
export type StackProps = MuiStackProps
export function Stack(props: StackProps) {
  return <MuiStack {...props} />
}

// AppBar
export type AppBarProps = MuiAppBarProps
export function AppBar(props: AppBarProps) {
  return <MuiAppBar {...props} />
}

// Toolbar
export type ToolbarProps = MuiToolbarProps
export function Toolbar(props: ToolbarProps) {
  return <MuiToolbar {...props} />
}
