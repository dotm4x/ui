import { WelcomeDialog } from '@dotm4x/ui'

export default function Text() {
  return (
    <WelcomeDialog>
      <WelcomeDialog.Trigger variant="outline">A short welcome</WelcomeDialog.Trigger>
      <WelcomeDialog.Content>
        <WelcomeDialog.Step title="Welcome to Notes">Write and keep ideas.</WelcomeDialog.Step>
        <WelcomeDialog.Step title="Stay in order">Folders hold related notes.</WelcomeDialog.Step>
        <WelcomeDialog.Step title="Find anything">Search reads every note.</WelcomeDialog.Step>
      </WelcomeDialog.Content>
    </WelcomeDialog>
  )
}
