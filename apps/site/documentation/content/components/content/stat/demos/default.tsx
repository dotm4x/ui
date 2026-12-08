import { Stat } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stat>
      <Stat.Label>Revenue</Stat.Label>
      <Stat.Value value={12400} format={{ style: 'currency', currency: 'USD' }} locale="en-US" />
      <Stat.Change value={0.082} locale="en-US">
        vs last month
      </Stat.Change>
    </Stat>
  )
}
