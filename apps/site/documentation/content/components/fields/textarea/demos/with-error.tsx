import { Textarea } from '@dotm4x/ui'

export default function WithError() {
  return <Textarea label="Message" defaultValue="Hi" error="Write at least 10 characters." />
}
