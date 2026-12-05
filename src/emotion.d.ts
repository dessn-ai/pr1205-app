import '@emotion/react'
import type { theme } from './theme'

type PortalTheme = typeof theme
declare module '@emotion/react' {
  export interface Theme extends PortalTheme {}
}
