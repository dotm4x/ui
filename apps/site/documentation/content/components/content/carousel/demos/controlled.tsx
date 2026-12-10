import { Button, Carousel, Inline, Stack } from '@dotm4x/ui'
import { useState } from 'react'

const slides = ['One', 'Two', 'Three', 'Four', 'Five']

export default function Controlled() {
  const [index, setIndex] = useState(0)

  return (
    <Stack>
      <Carousel aria-label="Photos" index={index} onIndexChange={setIndex}>
        <Carousel.Content>
          {slides.map((name, position) => (
            <Carousel.Item
              key={name}
              aria-label={`${String(position + 1)} of ${String(slides.length)}`}
            >
              <Inline
                style={{
                  height: '10rem',
                  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
                  borderRadius: 'var(--m4x-radius-lg)',
                  fontSize: 'var(--m4x-font-size-3xl)',
                  fontWeight: 'var(--m4x-font-weight-semibold)',
                }}
                gap={0}
                justify="center"
              >
                {name}
              </Inline>
            </Carousel.Item>
          ))}
        </Carousel.Content>
        <Carousel.Dots />
      </Carousel>
      <Inline gap={0} justify="between">
        <span>
          Slide {index + 1} of {slides.length}
        </span>
        <Button
          variant="outline"
          onClick={() => {
            setIndex(0)
          }}
        >
          Back to the first
        </Button>
      </Inline>
    </Stack>
  )
}
