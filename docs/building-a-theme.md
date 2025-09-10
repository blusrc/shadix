---
title: Building radix-to-shadcn theme
description: A strategy outline for building the theme variables
---

```css
@theme inline {
  /* background: :root{white} .dark{neutral-dark-1}  */
  --color-background: var(--background);
  /* foreground: neutral-12 */
  --color-foreground: var(--foreground);

  /* Will not handle with this registry */
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  /* duplicate neutral colorway */
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);

  /* Will provide different palettes as endpoints */
  /* Need to test those palettes first */
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);

  /* Steps 6-8 */
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);

  /* will base on red, ruby, tomato, crimson */
  --color-destructive: var(--destructive);
  /* need to add destructive-foreground, will take <color>-contrast var */
  /* need to add success, warning, info vars too */

  /* Neutral colors alignment */
  /* Step 12, 4 */
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);

  /* Step 11, 2? */
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);

  /* Step 12, 3 */
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);

  /* 2 approaches here: */
  /* Neutral: white/dark-1 and 12 */
  /* Primary: 9 and primary-contrast */
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);

  /* idk why this even exists, 12 and white/dark-1 */
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);

  /* idk why this even exists, 12 and white/dark-1 */
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);

  /* Need to override :root { --radius: Nrem } cssVar */
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}
```
