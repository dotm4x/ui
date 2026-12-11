import { Dialog, Paragraph, Stack } from '@dotm4x/ui'

export default function Pages() {
  return (
    <Dialog>
      <Dialog.Trigger variant="outline">About</Dialog.Trigger>
      <Dialog.Content size="small">
        <Dialog.Pages>
          <Dialog.Page id="home">
            <Dialog.Header>
              <Dialog.Title>Settings</Dialog.Title>
              <Dialog.Description>Version 1.2.0</Dialog.Description>
            </Dialog.Header>
            <Stack gap={2}>
              <Dialog.PageTrigger to="news" variant="secondary">
                What is new
              </Dialog.PageTrigger>
              <Dialog.PageTrigger to="legal" variant="secondary">
                Legal
              </Dialog.PageTrigger>
            </Stack>
          </Dialog.Page>
          <Dialog.Page id="news" title="What is new">
            <Paragraph>Pages inside dialogs.</Paragraph>
          </Dialog.Page>
          <Dialog.Page id="legal" title="Legal">
            <Paragraph>This application comes with no warranty.</Paragraph>
          </Dialog.Page>
        </Dialog.Pages>
      </Dialog.Content>
    </Dialog>
  )
}
