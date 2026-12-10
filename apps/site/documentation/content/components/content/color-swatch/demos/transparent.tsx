import { ColorSwatch, Inline } from '@dotm4x/ui'

export default function Transparent() {
  return (
    <Inline>
      {[100, 70, 40, 10].map((alpha) => (
        <ColorSwatch
          key={alpha}
          color={`rgb(37 99 235 / ${String(alpha)}%)`}
          label={`Blue at ${String(alpha)}%`}
          size="large"
        />
      ))}
    </Inline>
  )
}
