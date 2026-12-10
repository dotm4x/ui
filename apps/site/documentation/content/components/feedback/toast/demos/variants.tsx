import { Button, Inline, toast, ToastProvider } from '@dotm4x/ui'

export default function Variants() {
  return (
    <>
      <Inline>
        <Button variant="outline" onClick={() => toast.success('Changes saved.')}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast.danger('Could not save changes.')}>
          Error
        </Button>
        <Button variant="outline" onClick={() => toast.warning('The session is about to expire.')}>
          Warning
        </Button>
        <Button variant="outline" onClick={() => toast.info('A new version is available.')}>
          Info
        </Button>
      </Inline>
      <ToastProvider />
    </>
  )
}
