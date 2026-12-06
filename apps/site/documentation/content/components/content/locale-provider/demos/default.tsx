import { Calendar, LocaleProvider } from '@rayscale/frontier'

export default function Default() {
  return (
    <LocaleProvider locale="es-MX">
      <Calendar />
    </LocaleProvider>
  )
}
