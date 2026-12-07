// Regenerates the brand kit: `node assets/brand/build.mjs`.
// Needs Google Chrome, ImageMagick (`magick`) and Poppler (`pdftocairo`).
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'

const kit = fileURLToPath(new URL('.', import.meta.url))
const root = join(kit, '../..')
const temp = mkdtempSync(join(tmpdir(), 'frontier-brand-'))
const black = '#000000'
const white = '#fafaf8'
const slogan = ['Change the look.', 'Keep the behavior.']
const tagline = 'Components and icons you can make your own.'

// The mark is the one the site draws, so the two cannot drift apart.
const logo = readFileSync(join(root, 'apps/site/source/components/logo/logo.tsx'), 'utf8')
const shape = /d="([^"]+)"/.exec(logo)[1]
const mark = (fill) => `<path fill="${fill}" transform="rotate(-7 32 32)" d="${shape}"/>`

const outfit = pathToFileURL(
  join(
    root,
    'packages/frontier/node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  ),
).href
const font = `@font-face{font-family:Outfit;src:url(${outfit});font-weight:100 900}`

function chrome(html, flags) {
  const page = join(temp, 'page.html')
  writeFileSync(page, `<!doctype html><meta charset="utf-8">${html}`)
  execFileSync(
    'google-chrome',
    [
      '--headless=new',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--virtual-time-budget=2000',
      '--no-pdf-header-footer',
      ...flags,
      pathToFileURL(page).href,
    ],
    { stdio: 'ignore' },
  )
}

function save(path, content) {
  mkdirSync(join(kit, path, '..'), { recursive: true })
  writeFileSync(join(kit, path), content)
}

function shoot(path, width, height, body, background = '00000000') {
  mkdirSync(join(kit, path, '..'), { recursive: true })
  chrome(
    `<style>${font}*{margin:0;box-sizing:border-box}body{width:${width}px;height:${height}px;overflow:hidden;font-family:Outfit}</style>${body}`,
    [
      `--window-size=${width},${height}`,
      `--default-background-color=${background}`,
      `--screenshot=${join(kit, path)}`,
    ],
  )
}

function resize(from, path, size) {
  mkdirSync(join(kit, path, '..'), { recursive: true })
  execFileSync('magick', [join(kit, from), '-resize', size, join(kit, path)])
}

// The wordmark as outlines, so no file depends on the font being installed.
function outlineWordmark() {
  const pdf = join(temp, 'word.pdf')
  const svg = join(temp, 'word.svg')
  chrome(
    `<style>${font}@page{size:600px 200px;margin:0}body{margin:0;font:600 100px/200px Outfit}</style>Frontier`,
    [`--print-to-pdf=${pdf}`],
  )
  execFileSync('pdftocairo', ['-svg', pdf, svg])
  const source = readFileSync(svg, 'utf8')
  const glyphs = new Map(
    [...source.matchAll(/<g id="(glyph[^"]+)">\s*<path d="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  )
  const letters = [...source.matchAll(/<use xlink:href="#([^"]+)" x="([^"]+)" y="([^"]+)"/g)].map(
    (m) => ({ d: glyphs.get(m[1]).trim(), x: Number(m[2]), y: Number(m[3]) }),
  )
  const xs = []
  const ys = []
  for (const { d, x, y } of letters) {
    const numbers = d.match(/-?[\d.]+/g).map(Number)
    numbers.forEach((n, i) => (i % 2 === 0 ? xs.push(n + x) : ys.push(n + y)))
  }

  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const capHeight = -Math.min(...letters[0].d.match(/-?[\d.]+/g).map(Number))
  return {
    width: Math.max(...xs) - left,
    height: Math.max(...ys) - top,
    capHeight,
    capTop: letters[0].y - capHeight - top,
    draw: (fill) =>
      `<g fill="${fill}" transform="translate(${-left} ${-top})">${letters
        .map(({ d, x, y }) => `<path transform="translate(${x} ${y})" d="${d}"/>`)
        .join('')}</g>`,
  }
}

const word = outlineWordmark()

const svg = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="0 0 ${+width.toFixed(2)} ${+height.toFixed(2)}">${body}</svg>\n`

// The mark fills 54 of its 64 units. Everything below is measured against that.
const place = (fill, x, y) => `<g transform="translate(${x - 5} ${y - 5})">${mark(fill)}</g>`
const scale = 25 / word.capHeight
const wordWidth = word.width * scale
const wordAt = (fill, x, y) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${word.draw(fill)}</g>`

const lockups = {
  mark: (fill) => svg(54, 54, place(fill, 0, 0)),
  wordmark: (fill) => svg(wordWidth, word.height * scale, wordAt(fill, 0, 0)),
  'lockup-horizontal': (fill) =>
    svg(
      68.5 + wordWidth,
      54,
      place(fill, 0, 0) + wordAt(fill, 68.5, 27 - 12.5 - word.capTop * scale),
    ),
  'lockup-stacked': (fill) =>
    svg(
      wordWidth,
      68 + word.height * scale,
      place(fill, (wordWidth - 54) / 2, 0) + wordAt(fill, 0, 68),
    ),
}

const inline = (source, style) => source.replace('<svg ', `<svg style="${style}" `)

for (const [name, draw] of Object.entries(lockups)) {
  for (const [tone, fill] of [
    ['black', black],
    ['white', white],
  ]) {
    const source = draw(fill)
    save(`logo/svg/${name}-${tone}.svg`, source)
    const [, w, h] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(source).map(Number)
    const width = name === 'mark' ? 1024 : 1600
    const height = Math.round((width * h) / w)
    shoot(
      `logo/png/${name}-${tone}.png`,
      width,
      height,
      inline(source, `display:block;width:${width}px;height:${height}px`),
    )
  }
}

// Icons. The tile has rounded corners; the full-bleed square is for places that crop it themselves.
const tile = (radius, size) =>
  svg(
    64,
    64,
    `<rect width="64" height="64" rx="${radius}" fill="${black}"/><g transform="translate(32 32) scale(${size}) translate(-32 -32)">${mark(white)}</g>`,
  )
const render = (path, source) =>
  shoot(path, 1024, 1024, inline(source, 'display:block;width:1024px;height:1024px'))

save('icons/favicon.svg', tile(14, 0.82))
render('icons/icon-1024.png', tile(14, 0.82))
for (const size of [16, 32, 48, 192, 512]) {
  resize('icons/icon-1024.png', `icons/icon-${size}.png`, `${size}x${size}`)
}

render('icons/square-1024.png', tile(0, 0.72))
resize('icons/square-1024.png', 'icons/apple-touch-icon.png', '180x180')
render('icons/maskable-1024.png', tile(0, 0.62))
resize('icons/maskable-1024.png', 'icons/maskable-512.png', '512x512')
rmSync(join(kit, 'icons/maskable-1024.png'))
execFileSync('magick', [
  ...[16, 32, 48].map((size) => join(kit, `icons/icon-${size}.png`)),
  join(kit, 'icons/favicon.ico'),
])
mkdirSync(join(kit, 'social'), { recursive: true })
copyFileSync(join(kit, 'icons/square-1024.png'), join(kit, 'social/avatar-1024.png'))

// Social pieces.
const card = (name, top, right) =>
  `<div class="card ${name}" style="top:${top}px;right:${right}px"><div class="row">Notifications<div class="switch"><i></i></div></div><div class="button">Save</div></div>`

const banner = `<style>
.banner{width:1280px;height:640px;position:relative;background:${black};color:${white}}
.text{position:absolute;left:80px;top:80px;bottom:80px;display:flex;flex-direction:column;justify-content:space-between}
h1{font-size:76px;line-height:1.04;font-weight:600;letter-spacing:-.025em}
h1 span,p{display:block;color:#8a8a86}p{font-size:25px}
.card{position:absolute;width:340px;padding:24px;display:flex;flex-direction:column;gap:18px;font-size:20px;box-shadow:0 24px 60px #0008;background:var(--bg);color:var(--fg);border-radius:var(--r);border:var(--bw) solid var(--line)}
.row{display:flex;justify-content:space-between;align-items:center}
.switch{width:48px;height:28px;padding:3px;border-radius:var(--sr);background:var(--accent);display:flex;justify-content:flex-end}
.switch i{width:22px;height:22px;border-radius:var(--sr);background:var(--bg)}
.button{height:46px;border-radius:var(--br);background:var(--accent);color:var(--on);display:grid;place-items:center;font-weight:600;outline:3px solid var(--accent);outline-offset:3px}
.a{--bg:#fafaf8;--fg:#141414;--accent:#141414;--on:#fafaf8;--line:#e6e6e2;--bw:2px;--r:26px;--br:23px;--sr:14px}
.b{--bg:#262626;--fg:#fafaf8;--accent:#9db4ff;--on:#101830;--line:#3a3a3a;--bw:1px;--r:12px;--br:8px;--sr:14px}
.c{--bg:#f3ead8;--fg:#2c2316;--accent:#c2491d;--on:#fff6ea;--line:#2c2316;--bw:2px;--r:0px;--br:0px;--sr:0px}
</style><div class="banner"><div class="text">
${inline(lockups['lockup-horizontal'](white), 'width:192px;height:auto')}
<h1>${slogan[0]}<span>${slogan[1]}</span></h1><p>${tagline}</p></div>
${card('a', 56, 150)}${card('b', 236, 60)}${card('c', 416, 150)}</div>`

shoot('social/github-social-preview.png', 1280, 640, banner)
shoot(
  'social/open-graph.png',
  1200,
  630,
  `<div style="height:630px;display:flex;align-items:center;background:${black}"><div style="zoom:.9375">${banner}</div></div>`,
)

const centered = (width, height, size) =>
  `<div style="width:${width}px;height:${height}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${size * 0.9}px;background:${black};color:${white}">
${inline(lockups['lockup-horizontal'](white), `height:${size * 1.2}px;width:auto`)}
<div style="font-size:${size}px;font-weight:600;letter-spacing:-.02em">${slogan[0]} <span style="color:#8a8a86">${slogan[1]}</span></div></div>`

shoot('social/x-header.png', 1500, 500, centered(1500, 500, 56))
shoot('social/linkedin-cover.png', 1584, 396, centered(1584, 396, 48))
shoot(
  'social/square-post.png',
  1080,
  1080,
  `<div style="height:1080px;padding:96px;display:flex;flex-direction:column;justify-content:space-between;background:${black};color:${white}">
${inline(lockups.mark(white), 'width:128px;height:128px')}
<div style="font-size:100px;line-height:1.04;font-weight:600;letter-spacing:-.025em">${slogan[0]}<span style="display:block;color:#8a8a86">${slogan[1]}</span></div>
<div style="font-size:36px;color:#8a8a86">${tagline}</div></div>`,
)

// The palette of the default theme, read from the tokens.
const css = readFileSync(join(root, 'packages/frontier/source/styles/tokens/colors.css'), 'utf8')
const declarations = (block) =>
  Object.fromEntries(
    [...block.matchAll(/--frontier-([a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
  )
const [lightCss, darkCss] = css.split('/* Dark mode */')
const all = declarations(lightCss)
const resolve = (tokens) =>
  Object.fromEntries(
    Object.entries(tokens)
      .filter(([name]) => name.startsWith('color-'))
      .map(([name, value]) => {
        let out = value
        let reference
        while ((reference = /^var\(--frontier-([a-z0-9-]+)\)$/.exec(out))) {
          out = tokens[reference[1]] ?? all[reference[1]]
        }

        return [name.slice('color-'.length), out]
      }),
  )
const light = resolve(all)
const palette = {
  brand: { black, white },
  neutral: Object.fromEntries(
    Object.entries(all).filter(([name]) => /^(gray-\d+|white|black)$/.test(name)),
  ),
  light,
  dark: resolve({ ...all, ...declarations(darkCss) }),
}
save('colors/palette.json', `${JSON.stringify(palette, null, 2)}\n`)

const swatches = (title, colors) =>
  `<h2>${title}</h2><div class="grid">${Object.entries(colors)
    .map(
      ([name, value]) => `<div><i style="background:${value}"></i>${name}<br><b>${value}</b></div>`,
    )
    .join('')}</div>`
shoot(
  'colors/palette.png',
  1600,
  2800,
  `<style>body{background:#fff;color:#171717;padding:48px;font-size:15px}h2{margin:24px 0 16px;font-weight:600}.grid{display:grid;grid-template-columns:repeat(8,1fr);gap:16px}i{display:block;height:84px;margin-bottom:8px;border-radius:12px;border:1px solid #0002}b{font-weight:400;color:#737373;font-size:13px}</style>${swatches('Brand', palette.brand)}${swatches('Neutral', palette.neutral)}${swatches('Light mode', palette.light)}${swatches('Dark mode', palette.dark)}`,
  'ffffffff',
)

rmSync(temp, { recursive: true, force: true })
process.stdout.write('Brand kit written to assets/brand\n')
