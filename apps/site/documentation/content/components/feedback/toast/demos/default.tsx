import { Button, toast, ToastProvider } from '@dotm4x/ui'

export default function Default() {
  return (
    <>
      <Button onClick={() => toast('Link copied.')}>Show toast</Button>
      <ToastProvider />
    </>
  )
}
