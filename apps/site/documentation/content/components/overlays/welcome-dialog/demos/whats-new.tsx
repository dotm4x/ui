import { ComponentsDrawing, SuccessDrawing, UploadingDrawing, WelcomeDialog } from '@dotm4x/ui'

export default function WhatsNew() {
  return (
    <WelcomeDialog>
      <WelcomeDialog.Trigger variant="outline">What is new</WelcomeDialog.Trigger>
      <WelcomeDialog.Content>
        <WelcomeDialog.Step title="New panels" media={<ComponentsDrawing />}>
          Arrange the workspace the way the work goes.
        </WelcomeDialog.Step>
        <WelcomeDialog.Step title="Faster exports" media={<UploadingDrawing />}>
          Long recordings now export in the background.
        </WelcomeDialog.Step>
        <WelcomeDialog.Step title="Ready to go" media={<SuccessDrawing />}>
          Everything saved before is still in place.
        </WelcomeDialog.Step>
      </WelcomeDialog.Content>
    </WelcomeDialog>
  )
}
