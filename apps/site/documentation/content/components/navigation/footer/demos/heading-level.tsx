import { Footer } from '@dotm4x/ui'

export default function HeadingLevel() {
  return (
    <Footer>
      <Footer.Content>
        <Footer.Section>
          <Footer.Heading as="h3">Resources</Footer.Heading>
          <ul>
            <li>
              <a href="#">Documentation</a>
            </li>
            <li>
              <a href="#">Changelog</a>
            </li>
          </ul>
        </Footer.Section>
      </Footer.Content>
    </Footer>
  )
}
