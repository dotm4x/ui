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
const temp = mkdtempSync(join(tmpdir(), 'm4x-brand-'))
const black = '#111111'
const white = '#fafafa'
const slogan = ['A design system<br />you can make', 'your own.']
const tagline = 'Components, motion, themes, and illustrations for every state.'

const geist = pathToFileURL(
  join(
    root,
    'packages/ui/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  ),
).href
const mono = pathToFileURL(
  join(
    root,
    'packages/ui/node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2',
  ),
).href
const font = `@font-face{font-family:Geist;src:url(${geist});font-weight:100 900}@font-face{font-family:'Geist Mono';src:url(${mono});font-weight:100 900}`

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

function shoot(path, width, height, body, background = '00000000', scale = 1) {
  mkdirSync(join(kit, path, '..'), { recursive: true })
  chrome(
    `<style>${font}*{margin:0;box-sizing:border-box}body{width:${width}px;height:${height}px;overflow:hidden;font-family:Geist}</style>${body}`,
    [
      `--window-size=${width},${height}`,
      `--force-device-scale-factor=${scale}`,
      `--default-background-color=${background}`,
      `--screenshot=${join(kit, path)}`,
    ],
  )
}

function resize(from, path, size) {
  mkdirSync(join(kit, path, '..'), { recursive: true })
  execFileSync('magick', [join(kit, from), '-resize', size, join(kit, path)])
}

// Text in the mono face as outlines, so no file depends on the font being installed.
function outline(text) {
  const pdf = join(temp, 'word.pdf')
  const svg = join(temp, 'word.svg')
  chrome(
    `<style>${font}@page{size:600px 200px;margin:0}body{margin:0;white-space:pre;font:700 100px/200px 'Geist Mono';letter-spacing:-.04em}</style>${text}`,
    [`--print-to-pdf=${pdf}`],
  )
  execFileSync('pdftocairo', ['-svg', pdf, svg])
  const source = readFileSync(svg, 'utf8')
  const glyphs = new Map(
    [...source.matchAll(/<g id="(glyph[^"]+)">\s*<path d="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  )

  return [...source.matchAll(/<use xlink:href="#([^"]+)" x="([^"]+)" y="([^"]+)"/g)].map((m) => {
    const d = glyphs.get(m[1]).trim()
    const [x, y] = [Number(m[2]), Number(m[3])]
    const numbers = d.match(/-?[\d.]+/g).map(Number)
    const xs = numbers.filter((_, i) => i % 2 === 0).map((n) => n + x)
    const ys = numbers.filter((_, i) => i % 2 === 1).map((n) => n + y)

    return {
      d,
      x,
      y,
      left: Math.min(...xs),
      right: Math.max(...xs),
      top: Math.min(...ys),
      bottom: Math.max(...ys),
    }
  })
}

const letters = outline('m4x/ui')
// The letter m sets the measures: the square for the "dot" sits on its baseline.
const [m] = letters
const xHeight = m.y - m.top
const dot = xHeight * 0.36
const gap = xHeight * 0.2
const top = Math.min(...letters.map((letter) => letter.top))
const bottom = Math.max(...letters.map((letter) => letter.bottom))
// The slash and "ui" step back, as in the header.
const strength = [1, 1, 1, 0.45, 0.6, 0.6]

const square = (fill) =>
  `<rect x="${m.left - gap - dot}" y="${m.y - dot}" width="${dot}" height="${dot}" rx="${dot * 0.2}" fill="${fill}"/>`
const glyph = (fill, { d, x, y }, opacity = 1) =>
  `<path fill="${fill}" fill-opacity="${opacity}" transform="translate(${x} ${y})" d="${d}"/>`

const svg = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="0 0 ${+width.toFixed(2)} ${+height.toFixed(2)}">${body}</svg>\n`

const markLeft = m.left - gap - dot
const markWidth = m.right - markLeft

// The mark, ".m", centred on a point and as wide as asked.
const mark = (fill, cx, cy, width) => {
  const scale = width / markWidth

  return `<g transform="translate(${cx} ${cy}) scale(${scale}) translate(${-(markLeft + markWidth / 2)} ${-(m.top + m.y) / 2})">${square(fill)}${glyph(fill, m)}</g>`
}

const wordWidth = Math.max(...letters.map((letter) => letter.right)) - markLeft
const wordHeight = bottom - top
// The whole name, its left edge and top at a point, as tall as asked.
const name = (fill, x, y, height) => {
  const scale = height / wordHeight

  return `<g transform="translate(${x} ${y}) scale(${scale}) translate(${-markLeft} ${-top})">${square(fill)}${letters
    .map((letter, index) => glyph(fill, letter, strength[index]))
    .join('')}</g>`
}

// A tile of one color with the mark in the other. The mark takes two thirds, with air around it.
const tileOf = (back, fill, x, y, size, radius, share = 0.66) =>
  `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${radius}" fill="${back}"/>${mark(fill, x + size / 2, y + size / 2, size * share)}`

const nameWidth = (height) => (wordWidth * height) / wordHeight
const opposite = (fill) => (fill === black ? white : black)

const lockups = {
  mark: (fill) => svg(54, 54, mark(fill, 27, 27, 50)),
  wordmark: (fill) => svg(nameWidth(36), 36, name(fill, 0, 0, 36)),
  'lockup-horizontal': (fill) =>
    svg(
      72 + nameWidth(30),
      54,
      tileOf(fill, opposite(fill), 0, 0, 54, 13) + name(fill, 72, 12, 30),
    ),
  'lockup-stacked': (fill) =>
    svg(
      nameWidth(34),
      124,
      tileOf(fill, opposite(fill), (nameWidth(34) - 64) / 2, 0, 64, 15) + name(fill, 0, 90, 34),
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
const tile = (radius, share) => svg(64, 64, tileOf(black, white, 0, 0, 64, radius, share))
const render = (path, source) =>
  shoot(path, 1024, 1024, inline(source, 'display:block;width:1024px;height:1024px'))

save('icons/favicon.svg', tile(14, 0.68))
// The site's own favicon is that file.
save('../../apps/site/app/icon.svg', tile(14, 0.68))
render('icons/icon-1024.png', tile(14, 0.66))
for (const size of [16, 32, 48, 192, 512]) {
  resize('icons/icon-1024.png', `icons/icon-${size}.png`, `${size}x${size}`)
}

render('icons/square-1024.png', tile(0, 0.62))
resize('icons/square-1024.png', 'icons/apple-touch-icon.png', '180x180')
render('icons/maskable-1024.png', tile(0, 0.52))
resize('icons/maskable-1024.png', 'icons/maskable-512.png', '512x512')
rmSync(join(kit, 'icons/maskable-1024.png'))
execFileSync('magick', [
  ...[16, 32, 48].map((size) => join(kit, `icons/icon-${size}.png`)),
  join(kit, 'icons/favicon.ico'),
])
mkdirSync(join(kit, 'social'), { recursive: true })
copyFileSync(join(kit, 'icons/square-1024.png'), join(kit, 'social/avatar-1024.png'))

// Social pieces. They share the look of the site: its ground, its guide lines and its wordmark.
const dim = '#8f8f8f'

// The same wordmark as the header: a square for the "dot", the name in the mono face.
const wordmark = (size) =>
  `<div style="display:flex;align-items:baseline;font:700 ${size}px/1 'Geist Mono';letter-spacing:-.04em;color:${white}"><i style="align-self:flex-end;width:.3em;height:.3em;margin:0 .14em .12em 0;border-radius:.08em;background:currentColor"></i>m4x<span style="margin:0 .12em;font-weight:400;color:#737373">/</span><span style="color:${dim}">ui</span></div>`

// Hairlines that run across the piece, with a square where they cross.
const guides = (width, height, inset) => {
  const line = (style) => `<i style="position:absolute;background:#ffffff14;${style}"></i>`
  const mark = (x, y) =>
    `<i style="position:absolute;left:${x - 5}px;top:${y - 5}px;width:11px;height:11px;border:1px solid #ffffff2e;border-radius:3px;background:${black}"></i>`

  return [
    line(`left:${inset}px;top:0;width:1px;height:${height}px`),
    line(`left:${width - inset}px;top:0;width:1px;height:${height}px`),
    line(`left:0;top:${inset}px;width:${width}px;height:1px`),
    line(`left:0;top:${height - inset}px;width:${width}px;height:1px`),
    ...[inset, width - inset].flatMap((x) => [inset, height - inset].map((y) => mark(x, y))),
  ].join('')
}

// The banner: the name on the left, and on the right real pieces of the library laid out on the
// guide lines, each in a cell of its own. A light runs along one line, as ours can.
const lines = { x: [48, 600, 916, 1232], y: [48, 320, 592] }
const cells = lines.y
  .map((y) => `<i class="h" style="top:${y}px"></i>`)
  .concat(lines.x.map((x) => `<i class="v" style="left:${x}px"></i>`))
  .concat(
    lines.x.flatMap((x) =>
      lines.y.map((y) =>
        x === 316 || (x > 48 && x < 600)
          ? ''
          : `<i class="k" style="left:${x - 5}px;top:${y - 5}px"></i>`,
      ),
    ),
  )
  .join('')

const cell = (column, row, body) =>
  `<div class="cell" style="left:${lines.x[column]}px;top:${lines.y[row]}px;width:${lines.x[column + 1] - lines.x[column]}px;height:${lines.y[row + 1] - lines.y[row]}px">${body}</div>`

// Icons of the library itself, read from where it keeps them.
const icon = (name) =>
  `<span class="icon">${readFileSync(join(root, `packages/ui/source/icons/svg/${name}/icon.svg`), 'utf8')}</span>`
const icons = [
  'search',
  'bell',
  'heart',
  'copy',
  'sparkles',
  'download',
  'settings',
  'check',
  'trash',
]

const banner = `<style>
.banner{width:1280px;height:640px;position:relative;overflow:hidden;background:${black};color:${white}}
.banner i{font-style:normal}
.h,.v,.k{position:absolute}.h{left:0;width:1280px;height:1px;background:#ffffff12}.v{top:0;height:640px;width:1px;background:#ffffff12}
.k{width:11px;height:11px;border:1px solid #ffffff30;border-radius:3px;background:${black}}
.beam{position:absolute;left:600px;top:319px;width:316px;height:3px;background:linear-gradient(90deg,transparent,#60a5fa,transparent)}
.lit{position:absolute;left:910px;top:314px;width:13px;height:13px;border:1px solid #93c5fd;border-radius:3px;background:#1e3a5f;box-shadow:0 0 0 7px #60a5fa26}
.text{position:absolute;left:104px;top:104px;bottom:104px;display:flex;flex-direction:column;justify-content:space-between}
h1{font-size:50px;line-height:1.12;font-weight:600;letter-spacing:-.03em}h1 span{display:block;color:${dim}}
.lead{margin-top:18px;font-size:19px;line-height:1.5;color:${dim};width:430px;text-wrap:balance}
.install{align-self:flex-start;display:flex;gap:12px;padding:13px 18px;border:1px solid #ffffff17;border-radius:10px;background:#ffffff07;font:400 16px 'Geist Mono'}.install i{color:#737373}
.cell{position:absolute;display:grid;place-items:center}
.box{width:252px;border:1px solid #ffffff17;border-radius:16px;background:#191919;box-shadow:0 18px 30px -12px #0009;overflow:hidden;font-size:14px}
.pad{padding:18px}.title{font-size:16px;font-weight:600}.sub{margin-top:6px;color:${dim};font-size:13px;line-height:1.45}
.foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1px solid #ffffff12;background:#ffffff08}
.btn{height:32px;padding:0 13px;display:flex;align-items:center;border:1px solid #ffffff1a;border-radius:10px;background:#ffffff08;font-size:13px;font-weight:500}
.btn.red{border-color:transparent;background:#f8717133;color:#f87171}
.menu{width:220px;padding:6px;border:1px solid #ffffff17;border-radius:12px;background:#1b1b1b;box-shadow:0 18px 30px -12px #0009;font-size:14px}
.item{display:flex;justify-content:space-between;padding:9px 11px;border-radius:7px}.item i{color:#737373;font:400 12px 'Geist Mono'}.item.on{background:#ffffff12}
.sep{height:1px;margin:5px 4px;background:#ffffff12}
.field{width:252px;display:flex;flex-direction:column;gap:9px;font-size:14px;font-weight:500}
.input{height:38px;display:flex;align-items:center;padding:0 12px;border:1px solid #737373;border-radius:10px;background:#ffffff07;box-shadow:0 0 0 3px #73737366;font-weight:400}
.input i{width:1px;height:17px;margin-left:1px;background:${white}}
.row{display:flex;justify-content:space-between;align-items:center;margin-top:16px}
.switch{width:40px;height:23px;padding:2px;border-radius:99px;background:${white};display:flex;justify-content:flex-end}.switch i{width:19px;height:19px;border-radius:99px;background:#191919}
.tabs{display:flex;gap:4px;margin-top:18px}.tabs span{padding:7px 13px;border-radius:8px;color:${dim};font-size:13px}.tabs span.on{background:#ffffff12;color:${white}}
.set{display:grid;grid-template-columns:repeat(3,58px);gap:10px}
.icon{height:58px;display:grid;place-items:center;border:1px solid #ffffff17;border-radius:12px;background:#191919}.icon svg{width:24px;height:24px}
</style><div class="banner">${cells}<i class="beam"></i><i class="lit"></i>
<div class="text">${wordmark(34)}
<div><h1>${slogan[0]}<span>${slogan[1]}</span></h1><p class="lead">${tagline}</p></div>
<div class="install"><i>$</i>pnpm add @dotm4x/ui</div></div>
${cell(1, 0, `<div class="box"><div class="pad"><div class="title">Delete project?</div><div class="sub">Its pages and history go with it.</div></div><div class="foot"><span class="btn">Cancel</span><span class="btn red">Delete</span></div></div>`)}
${cell(2, 0, `<div class="menu"><div class="item on">New file<i>⌘N</i></div><div class="item">Open<i>⌘O</i></div><div class="item">Share<i>›</i></div><div class="sep"></div><div class="item">Print<i>⌘P</i></div></div>`)}
${cell(1, 1, `<div class="field">Email<div class="input">ada@m4x.dev<i></i></div><div class="row">Notifications<div class="switch"><i></i></div></div><div class="tabs"><span class="on">Preview</span><span>Code</span></div></div>`)}
${cell(2, 1, `<div class="set">${icons.map(icon).join('')}</div>`)}
</div>`

shoot('social/github-social-preview.png', 1280, 640, banner)
shoot('social/readme-banner.png', 1280, 640, banner, '00000000', 2)
shoot(
  'social/open-graph.png',
  1200,
  630,
  `<div style="height:630px;display:flex;align-items:center;background:${black}"><div style="zoom:.9375">${banner}</div></div>`,
)
// What the site hands to anyone who shares a link, and what the README shows.
copyFileSync(join(kit, 'social/open-graph.png'), join(root, 'apps/site/app/opengraph-image.png'))

const centered = (width, height, size) =>
  `<div style="position:relative;width:${width}px;height:${height}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${size * 0.9}px;background:${black};color:${white}">${guides(width, height, size)}
${wordmark(size * 1.1)}
<div style="font-size:${size}px;font-weight:600;letter-spacing:-.02em">${slogan[0].replace('<br />', ' ')} <span style="color:${dim}">${slogan[1]}</span></div></div>`

shoot('social/x-header.png', 1500, 500, centered(1500, 500, 56))
shoot('social/linkedin-cover.png', 1584, 396, centered(1584, 396, 48))
shoot(
  'social/square-post.png',
  1080,
  1080,
  `<div style="position:relative;height:1080px;padding:128px;display:flex;flex-direction:column;justify-content:space-between;background:${black};color:${white}">${guides(1080, 1080, 72)}
${wordmark(76)}
<div style="font-size:92px;line-height:1.04;font-weight:600;letter-spacing:-.025em">${slogan[0]}<span style="display:block;color:${dim}">${slogan[1]}</span></div>
<div style="font-size:34px;color:${dim}">${tagline}</div></div>`,
)

// The palette of the default theme, read from the tokens.
const css = readFileSync(join(root, 'packages/ui/source/styles/tokens/colors.css'), 'utf8')
const declarations = (block) =>
  Object.fromEntries(
    [...block.matchAll(/--m4x-([a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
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
        while ((reference = /^var\(--m4x-([a-z0-9-]+)\)$/.exec(out))) {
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
