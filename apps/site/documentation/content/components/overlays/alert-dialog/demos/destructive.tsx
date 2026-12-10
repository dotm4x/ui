import { AlertDialog, Button } from '@dotm4x/ui'

export default function Destructive() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="danger">Delete account</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete this account?</AlertDialog.Title>
          <AlertDialog.Description>
            Projects and history are deleted for good. This cannot be undone.
          </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Keep my account</AlertDialog.Cancel>
          <AlertDialog.Action variant="danger">Delete account</AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  )
}
