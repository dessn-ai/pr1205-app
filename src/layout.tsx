import styled from '@emotion/styled'

// The portal's own layout, on the design system's theme.
export const Shell = styled.div(({ theme }) => ({
  minHeight: '100vh',
  display: 'grid',
  gridTemplateColumns: '240px 1fr',
  background: theme.colors.brand.winterWhite,
  fontFamily: theme.fonts.body,
  [`@media (max-width: ${theme.breakpoints.lg})`]: { gridTemplateColumns: '200px 1fr' },
}))

export const Side = styled.nav(({ theme }) => ({
  background: theme.colors.brand.midnight,
  color: '#fff',
  padding: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.space.sm,
  a: { color: '#fff', textDecoration: 'none', padding: `${theme.space.sm} 12px`, borderRadius: theme.radii.md },
  'a.active': { background: theme.colors.brand.jewelPurple },
}))

export const Main = styled.main(({ theme }) => ({ padding: theme.space.lg, display: 'flex', flexDirection: 'column', gap: theme.space.lg }))

export const Grid = styled.div(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: theme.space.md,
  [`@media (max-width: ${theme.breakpoints.md})`]: { gridTemplateColumns: '1fr' },
}))

export const Stat = styled.div(({ theme }) => ({ fontSize: 32, fontWeight: 700, color: theme.colors.brand.jewelPurple }))
export const Muted = styled.p(({ theme }) => ({ color: theme.colors.muted, margin: 0 }))
export const Pill = styled.span<{ tone: 'success' | 'warning' }>(({ theme, tone }) => ({
  color: theme.colors[tone],
  background: `${theme.colors[tone]}1a`,
  borderRadius: 999,
  padding: '2px 10px',
  fontSize: 13,
}))
