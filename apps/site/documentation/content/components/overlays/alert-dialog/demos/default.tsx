import { AlertDialog, Button } from '@dotm4x/ui'

export default function Default() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger>
        <Button variant="outline">Sign out</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Sign out?</AlertDialog.Title>
          <AlertDialog.Description>
            Signing in again is needed to see the projects.
          </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action>Sign out</AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  )
}
