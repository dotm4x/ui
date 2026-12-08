import { Button, Heart, ParticlesEffect } from '@rayscale/frontier'

export default function Default() {
  return (
    <ParticlesEffect>
      <Button variant="outline">
        <Heart />
        Like
      </Button>
    </ParticlesEffect>
  )
}
