import { ChoicePicker } from '@rayscale/frontier'

const colors = [
  ['Color', 'Blue', '#2563eb'],
  ['Accent', 'Green', '#15803d'],
  ['Text', 'Orange', '#f97316'],
  ['Border', 'Pink', '#db2777'],
] as const

export default function Many() {
  return (
    <ChoicePicker defaultValue={colors.map(([, name]) => name)} label="Palette" type="multiple">
      {colors.map(([group, name, color]) => (
        <ChoicePicker.Group key={group} label={group}>
          <ChoicePicker.Option
            preview={
              <span
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: '50%',
                  background: color,
                }}
              />
            }
            value={name}
          >
            {name}
          </ChoicePicker.Option>
        </ChoicePicker.Group>
      ))}
    </ChoicePicker>
  )
}
