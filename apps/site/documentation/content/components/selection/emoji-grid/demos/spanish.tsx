import { EmojiGrid, LocaleProvider } from '@dotm4x/ui'

export default function Spanish() {
  return (
    <LocaleProvider locale="es">
      <EmojiGrid defaultSkinTone="medium" />
    </LocaleProvider>
  )
}
