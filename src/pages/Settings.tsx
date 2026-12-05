import { Button, Card, Heading, Stack } from '@dessn-test-bot/pr1205-ui'
import { Muted } from '../layout'

export function Settings() {
  return (
    <Stack>
      <Heading>Settings</Heading>
      <Card>
        <Stack>
          <label style={{ display: 'grid', gap: 6 }}>
            Company name
            <input defaultValue="Flexible Rentals Inc." style={{ padding: 10, borderRadius: 8, border: '1px solid #ccc' }} />
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            Payout email
            <input defaultValue="payouts@example.com" style={{ padding: 10, borderRadius: 8, border: '1px solid #ccc' }} />
          </label>
          <Muted>Payouts go out every other Friday.</Muted>
          <div><Button>Save changes</Button></div>
        </Stack>
      </Card>
    </Stack>
  )
}
