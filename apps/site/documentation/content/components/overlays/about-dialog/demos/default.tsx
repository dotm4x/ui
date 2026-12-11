import { AboutDialog, AppWindow, Paragraph } from '@dotm4x/ui'

export default function Default() {
  return (
    <AboutDialog>
      <AboutDialog.Trigger variant="outline">About Studio</AboutDialog.Trigger>
      <AboutDialog.Content
        name="Studio"
        icon={<AppWindow />}
        developer="Frontier"
        version="1.2.0"
        releaseNotes={<Paragraph>Faster exports and a darker theme.</Paragraph>}
        description={<Paragraph>Record, trim, and share sound.</Paragraph>}
        website="#website"
        supportUrl="#support"
        issueUrl="#issues"
        links={[{ label: 'Donate', href: '#donate' }]}
        credits={[
          { title: 'Design', people: ['Ada Lovelace'] },
          { title: 'Code', people: [{ name: 'Alan Turing', href: '#alan' }, 'Grace Hopper'] },
        ]}
        copyright="© 2026 Frontier"
        license="This application comes with no warranty."
        debugInfo={'Studio 1.2.0\nLinux 7.3'}
      />
    </AboutDialog>
  )
}
