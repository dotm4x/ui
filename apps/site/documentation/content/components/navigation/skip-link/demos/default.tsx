import { Inline, Link, Paragraph, SkipLink, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack>
      <SkipLink href="#skip-link-demo">Skip the links</SkipLink>
      <Inline gap={4}>
        <Link href="#home">Home</Link>
        <Link href="#guide">Guide</Link>
        <Link href="#pricing">Pricing</Link>
      </Inline>
      <Paragraph id="skip-link-demo">The content starts here.</Paragraph>
    </Stack>
  )
}
