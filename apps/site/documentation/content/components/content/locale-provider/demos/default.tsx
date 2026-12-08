import { Calendar, LocaleProvider } from '@dotm4x/ui'

export default function Default() {
  return (
    <LocaleProvider locale="es-MX">
      <Calendar />
    </LocaleProvider>
  )
}
