import { ChoicePicker } from '@dotm4x/ui'

export default function Descriptions() {
  return (
    <ChoicePicker closeOnSelect={false} label="Plan">
      <ChoicePicker.Option description="For one person" value="solo">
        Solo
      </ChoicePicker.Option>
      <ChoicePicker.Option description="Up to ten people" value="team">
        Team
      </ChoicePicker.Option>
      <ChoicePicker.Option description="No limit" value="company">
        Company
      </ChoicePicker.Option>
    </ChoicePicker>
  )
}
