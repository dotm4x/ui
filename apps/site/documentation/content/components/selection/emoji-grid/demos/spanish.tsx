import { EmojiGrid } from '@dotm4x/ui'

export default function Spanish() {
  return (
    <EmojiGrid
      defaultSkinTone="medium"
      labels={{ preview: 'Elige un emoji', search: 'Buscar emoji' }}
      locale="es"
    />
  )
}
