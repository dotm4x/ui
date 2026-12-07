import { SegmentedControl } from '@rayscale/frontier'

const plans = (
  <>
    <SegmentedControl.Item value="free">Free</SegmentedControl.Item>
    <SegmentedControl.Item value="pro">Pro</SegmentedControl.Item>
    <SegmentedControl.Item disabled value="enterprise">
      Enterprise
    </SegmentedControl.Item>
  </>
)

export default function Disabled() {
  return (
    <>
      <SegmentedControl label="One option" defaultValue="free">
        {plans}
      </SegmentedControl>
      <SegmentedControl disabled label="Whole control" defaultValue="free">
        {plans}
      </SegmentedControl>
    </>
  )
}
