import { extendTheme } from '@dessn-test-bot/pr1205-ui'

// The portal's brand on top of the design system's base theme.
export const theme = extendTheme({
  colors: { brand: { winterWhite: '#f4f1ff', jewelPurple: '#4d1fd1' }, success: '#1f8a5b', warning: '#b7791f' },
  breakpoints: { lg: '1432px' },
})
