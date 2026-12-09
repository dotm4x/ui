/** What the editor sends to the frame. */
export type EditorMessage =
  | {
      type: 'run'
      code: string
      /** The theme. */
      css: string
      /** What the CSS tab holds, or the styles of the screen shown. */
      styles: string
      theme: string
      mode: 'dark' | 'light'
      /** Which template the code comes from: another one starts the canvas fitted again. */
      scene: string
      /** Shown on a canvas to pan and zoom, or else as a page of the frame's width. */
      board: boolean
      /** The variables whose values the editor wants back. */
      tokens: readonly string[]
      /** The Google Fonts stylesheets of the theme. */
      fonts: readonly string[]
    }
  /** Variables set at once, while a color is dragged, before the theme takes them. */
  | { type: 'paint'; values: { [token: string]: string } }

export type RunMessage = Extract<EditorMessage, { type: 'run' }>

/** What the frame answers. */
export type FrameMessage =
  | { type: 'ready' }
  | { type: 'ran'; error?: string | undefined }
  | { type: 'computed'; values: { [token: string]: string } }
