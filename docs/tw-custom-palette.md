# Using a custom palette

Always purge Tailwind default colors first when using this registry.

Add this to your global CSS (e.g. `app/globals.css`) before installing any registry item:

```css
@import "tailwindcss";
@theme {
  /* purge Tailwind's default color variables */
  --color-*: initial;
}
```

Then install an endpoint, for example all Radix colors:

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/all-colors.json
```

This registry defines Radix tokens as `--color-<scale>-<step>` variables in both light and dark.
