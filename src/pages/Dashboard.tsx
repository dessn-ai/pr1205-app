import { Button, Card, Heading, Stack } from '@dessn-test-bot/pr1205-ui'
import { Grid, Muted, Stat } from '../layout'

const stats = [
  { label: 'Active partners', value: '128' },
  { label: 'Payouts this month', value: '$84,210' },
  { label: 'Open requests', value: '7' },
]

export function Dashboard() {
  return (
    <Stack gap="lg">
      <Heading>Good morning, Sam</Heading>
      <Grid>
        {stats.map(s => (
          <Card key={s.label}>
            <Muted>{s.label}</Muted>
            <Stat>{s.value}</Stat>
          </Card>
        ))}
      </Grid>
      <Card>
        <Stack>
          <Heading>Next payout</Heading>
          <Muted>Friday, December 12 · 41 partners · $22,940</Muted>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button>Review payout</Button>
            <Button variant="ghost">Export CSV</Button>
          </div>
        </Stack>
      </Card>
    </Stack>
  )
}
