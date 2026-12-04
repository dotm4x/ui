# Typeface

The typeface carries most of the content. Which families an interface uses is decided by its [theme](./themes.md). These rules hold for any of them.

## Typeface rules

Use one family for interface text, and one of equal width for code. A single text family keeps the voice consistent, and lets weight and size do the work of hierarchy. A theme that adds a second family for headings gives it that job alone.

A family must offer enough weights to build a hierarchy, tell similar letters and digits apart, and cover the languages the interface is written in. The system font stands in while a family loads or when it is unavailable.

## Hierarchy

Use a small number of levels. Each level should be clearly different from the one above and below it. Hierarchy comes first from size and then from weight. Color should not carry hierarchy alone.

Emphasis within a line should use weight, not capital letters or decoration.

| Do                            | Don't                                                  |
| ----------------------------- | ------------------------------------------------------ |
| Emphasize a word with weight. | Emphasize a word with capital letters or an underline. |

## Readability

Use sentence case for labels, headings, and body text. Avoid all-caps text except for short, deliberate labels, because it is harder to read and reads as shouting. Keep line lengths comfortable for reading, and do not compress text to fit a control.

| Do                    | Don't                 |
| --------------------- | --------------------- |
| Write "Save changes". | Write "SAVE CHANGES". |

## Labels in controls

A control's label should match the control's size. A small control uses a small label. A label should never be smaller than the minimum readable size for its context.

## Numbers

Numbers that are compared or stacked should align. Use the same width for digits where alignment matters, such as counters and tables.

## Code

Code uses a monospace family so characters align between lines. It always reads
left to right, even when the surrounding interface is right to left. Code type is
not smaller than the minimum readable size for its context, and its decoration
such as line numbers stays out of the copied text.

## Principle

Type should be the clearest route into the content. A reader should understand the structure of a page from its type before they read the words.
