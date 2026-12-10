# Values

This page lists the concrete values behind the foundations. Each category links back to its guideline, which explains when and why to use these values. Use the names here, not raw numbers, when designing.

These are the values of [the dotm4x/ui theme](./dotm4x.md), not rules. Another theme sets its own values for what [Themes](./themes.md) lets it decide.

Pixel values assume a root size of 16 px.

## Colors

### Neutral palette

| Name     | Hex       |
| -------- | --------- |
| Gray 50  | `#fafafa` |
| Gray 100 | `#f5f5f5` |
| Gray 200 | `#e5e5e5` |
| Gray 300 | `#d4d4d4` |
| Gray 400 | `#a3a3a3` |
| Gray 500 | `#737373` |
| Gray 600 | `#525252` |
| Gray 700 | `#404040` |
| Gray 800 | `#262626` |
| Gray 900 | `#171717` |
| Gray 950 | `#0a0a0a` |
| White    | `#ffffff` |
| Black    | `#000000` |

### Roles

| Role               | Light          | Dark           |
| ------------------ | -------------- | -------------- |
| Primary            | `#262626`      | `#f5f5f5`      |
| On primary         | `#fafafa`      | `#262626`      |
| Primary hover      | `#3a3a3a`      | `#e0e0e0`      |
| Primary active     | `#4a4a4a`      | `#cccccc`      |
| Secondary          | `#f5f5f5`      | `#202020`      |
| On secondary       | `#262626`      | `#f5f5f5`      |
| Secondary hover    | `#efefef`      | `#262626`      |
| Secondary active   | `#e8e8e8`      | `#2e2e2e`      |
| Danger             | `#b91c1c`      | `#f87171`      |
| Danger subtle      | `#fef2f2`      | `#450a0a`      |
| Danger border      | `#fecaca`      | `#7f1d1d`      |
| Success            | `#166534`      | `#86efac`      |
| Success subtle     | `#f0fdf4`      | `#052e16`      |
| Success border     | `#bbf7d0`      | `#166534`      |
| Warning            | `#854d0e`      | `#fde68a`      |
| Warning subtle     | `#fffbeb`      | `#422006`      |
| Warning border     | `#fde68a`      | `#854d0e`      |
| Information        | `#1e40af`      | `#93c5fd`      |
| Information subtle | `#eff6ff`      | `#172554`      |
| Information border | `#bfdbfe`      | `#1e40af`      |
| Background         | `#fafafa`      | `#111111`      |
| Surface            | `#ffffff`      | `#141414`      |
| Raised surface     | `#ffffff`      | `#191919`      |
| Floating surface   | `#ffffff`      | `#1b1b1b`      |
| Sunken surface     | `#f7f7f7`      | `#0f0f0f`      |
| Surface hover      | `#f5f5f5`      | `#1f1f1f`      |
| Surface active     | `#ececec`      | `#2a2a2a`      |
| Highlight          | `#f2f2f2`      | `#252525`      |
| Overlay            | Black, 50%     | Black, 70%     |
| Text               | `#262626`      | `#f5f5f5`      |
| Text muted         | `#686868`      | `#8f8f8f`      |
| Text subtle        | `#737373`      | `#737373`      |
| Text disabled      | `#a3a3a3`      | `#525252`      |
| Text inverse       | `#ffffff`      | `#171717`      |
| Border             | Black, 8%      | White, 7%      |
| Border strong      | Black, 13%     | White, 12%     |
| Border subtle      | Black, 5%      | White, 5%      |
| Border disabled    | `#e5e5e5`      | `#262626`      |
| Field border       | Text, 12%      | Text, 8%       |
| Field background   | Surface        | Text, 2.5%     |
| Focus              | `#171717`      | `#f5f5f5`      |
| Focus ring         | `#a3a3a3`, 45% | `#737373`, 45% |
| Disabled           | `#f5f5f5`      | `#262626`      |
| On disabled        | `#a3a3a3`      | `#737373`      |
| Shadow             | Black, 5%      | Black, 12%     |
| Strong shadow      | Black, 8%      | Black, 24%     |

## Spacing

| Step | Size  |
| ---- | ----- |
| 0    | 0 px  |
| 1    | 4 px  |
| 2    | 8 px  |
| 3    | 12 px |
| 4    | 16 px |
| 5    | 20 px |
| 6    | 24 px |
| 8    | 32 px |
| 10   | 40 px |
| 12   | 48 px |
| 16   | 64 px |

## Radius

| Step              | Size    |
| ----------------- | ------- |
| XS                | 4 px    |
| SM                | 6 px    |
| MD                | 8 px    |
| LG                | 10 px   |
| XL                | 14 px   |
| 2XL               | 16 px   |
| Full              | 9999 px |
| Field, and button | 10 px   |

## Borders

| Token                | Width |
| -------------------- | ----- |
| Default border width | 1 px  |
| Subtle border width  | 1 px  |

## Focus

| Token              | Value |
| ------------------ | ----- |
| Focus width        | 2 px  |
| Focus offset       | 2 px  |
| Inset focus offset | -2 px |
| Focus ring width   | 4 px  |

## Controls

### Sizes

| Token  | Size  |
| ------ | ----- |
| Small  | 28 px |
| Medium | 36 px |
| Large  | 40 px |

### Item height

| Token | Height |
| ----- | ------ |
| Item  | 36 px  |

## Shadows

| Step   | Layers                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------------- |
| Small  | Offset 0, 1 px; blur 2 px; shadow color                                                                       |
| Medium | Offset 0, 4 px; blur 6 px; spread -4 px, plus offset 0, 10 px; blur 15 px; spread -3 px; strong shadow color  |
| Large  | Offset 0, 8 px; blur 10 px; spread -6 px, plus offset 0, 20 px; blur 25 px; spread -5 px; strong shadow color |

## Blur

| Step    | Radius |
| ------- | ------ |
| None    | 0 px   |
| Subtle  | 4 px   |
| Medium  | 8 px   |
| Strong  | 16 px  |
| Intense | 24 px  |

## Layout

### Breakpoints

| Name     | Width    |
| -------- | -------- |
| Compact  | < 600 px |
| Medium   | 600–959  |
| Expanded | 960–1279 |
| Wide     | ≥ 1280   |

### Navigation

| Token              | Value                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------- |
| Compact navigation | At and below 48 rem (768 px); see [compact navigation](../patterns/compact-navigation.md) |

### Grid

| Name     | Margin | Gutter |
| -------- | ------ | ------ |
| Compact  | 16     | 16     |
| Medium   | 24     | 24     |
| Expanded | 32     | 24     |
| Wide     | 48     | 32     |

### Content widths

| Name        | Width           |
| ----------- | --------------- |
| Small       | 40 rem (640 px) |
| Medium      | 48 rem (768 px) |
| Large       | 64 rem          |
| Extra large | 90 rem          |

### Reading

| Token           | Value |
| --------------- | ----- |
| Reading measure | 68ch  |

## Layering

| Token   | Value |
| ------- | ----- |
| Sticky  | 10    |
| Overlay | 50    |
| Toast   | 100   |
| Tooltip | 1000  |

## Motion

### Durations

| Token   | Duration |
| ------- | -------- |
| Fast    | 120 ms   |
| Base    | 160 ms   |
| Medium  | 200 ms   |
| Slow    | 800 ms   |
| Enter   | 360 ms   |
| Exit    | 240 ms   |
| Minimum | 120 ms   |
| Delay   | 350 ms   |

### Easing

| Token                 | Curve                            |
| --------------------- | -------------------------------- |
| Standard              | `ease`                           |
| Spring                | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| Emphasized decelerate | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Emphasized accelerate | `cubic-bezier(0.5, 0, 0.75, 0)`  |

### Icon motion

| Movement | Travel                           | Duration | Easing   |
| -------- | -------------------------------- | -------- | -------- |
| Nudge    | 3 units on the 24-unit grid      | Medium   | Spring   |
| Turn     | 90° for a turn, 180° to flip     | Enter    | Standard |
| Draw     | The whole stroke                 | Enter    | Standard |
| Ring     | 12° swing on each side, decaying | Slow     | Standard |
| Shake    | 2 units to each side, decaying   | Enter    | Standard |
| Sweep    | One full turn per cycle          | Slow     | Linear   |
| Pop      | Scale up by 12%                  | Medium   | Spring   |
| Lift     | 2 units up                       | Medium   | Spring   |
| Tilt     | 12° counterclockwise             | Medium   | Spring   |

A movement returns to rest in the Exit duration.

## Typeface

### Family

| Token  | Value                                                      |
| ------ | ---------------------------------------------------------- |
| Family | Geist, with the system font and a sans-serif fallback      |
| Mono   | Geist Mono, with the system monospace font as the fallback |

### Sizes

| Step | Size  |
| ---- | ----- |
| XS   | 12 px |
| SM   | 14 px |
| MD   | 16 px |
| LG   | 18 px |
| XL   | 20 px |
| 2XL  | 24 px |
| 3XL  | 32 px |

The display size, for the one statement that opens a page, grows with the width from 40 px to 72 px,
and its letters sit 0.03 em closer.

### Weights

| Token    | Weight |
| -------- | ------ |
| Regular  | 400    |
| Medium   | 500    |
| Semibold | 600    |
| Bold     | 700    |

### Line heights

| Token   | Value |
| ------- | ----- |
| Display | 1.02  |
| Tight   | 1.2   |
| Normal  | 1.5   |
| Relaxed | 1.7   |
