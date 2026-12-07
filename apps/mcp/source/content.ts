export interface TGuideline {
  id: string
  title: string
  body: string
}

export interface TPage {
  path: string
  title: string
  description: string
  body: string
}

export interface TComponent extends TPage {
  name: string
  group: string
  demos: { [name: string]: string }
}

export interface TIcon {
  component: string
  name: string
  description: string
  keywords: string[]
}

export interface TContent {
  guidelines: TGuideline[]
  pages: TPage[]
  components: TComponent[]
  icons: TIcon[]
  /** The token stylesheets of the package, which a theme is checked against. */
  tokens: string
  /** The version of the package this content describes. */
  version: string
}
