import { Card, Heading, Stack, useTheme } from '@dessn-test-bot/pr1205-ui'
import { Pill } from '../layout'

const partners = [
  { name: 'Northwind Homes', city: 'Austin, TX', status: 'success' as const, label: 'Active' },
  { name: 'Bluebird Living', city: 'Denver, CO', status: 'success' as const, label: 'Active' },
  { name: 'Harbor Rentals', city: 'Tampa, FL', status: 'warning' as const, label: 'Pending' },
  { name: 'Summit Apartments', city: 'Salt Lake City, UT', status: 'success' as const, label: 'Active' },
]

export function Partners() {
  const theme = useTheme()
  return (
    <Stack>
      <Heading>Partners</Heading>
      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: theme.fonts.body }}>
          <thead>
            <tr style={{ textAlign: 'left', color: theme.colors.muted }}>
              <th style={{ padding: theme.space.sm }}>Name</th>
              <th style={{ padding: theme.space.sm }}>City</th>
              <th style={{ padding: theme.space.sm }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {partners.map(p => (
              <tr key={p.name} style={{ borderTop: `1px solid ${theme.colors.brand.jewelPurple}22` }}>
                <td style={{ padding: theme.space.sm }}>{p.name}</td>
                <td style={{ padding: theme.space.sm }}>{p.city}</td>
                <td style={{ padding: theme.space.sm }}><Pill tone={p.status}>{p.label}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Stack>
  )
}
