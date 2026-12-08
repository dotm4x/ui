import { Button, Heart, ParticlesEffect } from '@dotm4x/ui'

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
