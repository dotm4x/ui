# dotm4x/ui themes

What a theme is, shared by the site and the MCP server: its stylesheet (`theme`), the choices and the
catalogue (`options`), Google Fonts (`google-fonts`), and the check of roles and contrast (`check`).

```bash
pnpm --filter @dotm4x/ui-themes check:themes path/to/acme-theme.css
```

`pnpm --filter @dotm4x/ui-themes fonts` rewrites the list of Google families.
