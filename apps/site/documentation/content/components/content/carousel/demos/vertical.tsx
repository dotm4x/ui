import { Carousel } from '@dotm4x/ui'

const slides = ['One', 'Two', 'Three', 'Four', 'Five']

const slide = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '10rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  fontSize: 'var(--m4x-font-size-3xl)',
  fontWeight: 'var(--m4x-font-weight-semibold)',
}

export default function Vertical() {
  return (
    <Carousel aria-label="Photos" orientation="vertical" style={{ height: '11rem' }}>
      <Carousel.Content>
        {slides.map((name, index) => (
          <Carousel.Item key={name} aria-label={`${String(index + 1)} of ${String(slides.length)}`}>
            <div style={slide}>{name}</div>
          </Carousel.Item>
        ))}
      </Carousel.Content>
      <Carousel.Previous />
      <Carousel.Next />
    </Carousel>
  )
}
