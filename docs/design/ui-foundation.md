# UI Foundation

The visual foundation of the web app: tokens, primitives, patterns and the two product shells.
Open **`/dev/ui`** in development to see all of it, in both themes.

## Principles

1. **Restraint over ornament.** Feel premium through spacing, type and contrast. No
   gradients, glows, illustrations or decorative color.
2. **Monochrome first.** Grayscale carries the interface. Color is a signal, never decoration.
3. **Hierarchy from size and weight.** Not from color, and not from extra boxes.
4. **Calm density.** Coaches scan a lot of data: keep it aligned, quiet and well spaced.
   Students act in the gym: keep it large, short and within thumb reach.
5. **Accessible by default.** Every text/background token pair (including badges and
   placeholders) is at least 4.5:1 in both themes (WCAG AA), every interactive element shows a
   visible focus outline, and everything works with the keyboard. Re-check contrast when you
   change a token.
6. **Professional tool, not a wellness app.** Write plain copy, use real training
   terminology and avoid hype.

## Theme

- **Dark is the primary theme.** Light is supported for coaches who prefer it.
- All color comes from CSS variables in `apps/web/src/index.css`. Light values are on `:root`,
  dark values on `.dark`. Tailwind exposes them as utilities (`bg-card`, `text-muted-foreground`,
  `border-border-strong`, ...) through `@theme inline`.
- `index.html` sets `<html class="dark">` and applies a saved `light` choice before first paint.
  `src/lib/theme.ts` (`useTheme`, `setTheme`) and `<ThemeToggle>` change it.
- **Never use raw colors** (`bg-zinc-900`, `#111`, `text-white`) in components. If a token is
  missing, add it to both themes and to the showcase.
- Token names follow shadcn/ui so components added with the shadcn CLI keep working.

## Color tokens

Surfaces stack from back to front. Each one is slightly lighter in dark mode.

| Token        | Use                                              |
| ------------ | ------------------------------------------------ |
| `background` | App canvas                                       |
| `card`       | Cards, panels, lists, stat cards                 |
| `popover`    | Dialogs, select menus, anything floating         |
| `muted`      | Quiet fills: active tab, avatars, neutral badges |
| `field`      | Form controls (inset, darker than the card)      |

| Token              | Use                                                         |
| ------------------ | ----------------------------------------------------------- |
| `foreground`       | Primary text                                                |
| `muted-foreground` | Secondary text, labels, icons at rest (AA on every surface) |
| `border`           | Default dividers and outlines (low-alpha white or black)    |
| `border-strong`    | Hover outlines, dashed empty states, emphasis               |
| `input`            | Form control borders                                        |
| `ring`             | Focus outline                                               |
| `primary`          | Main action: white on dark, near-black on light             |
| `secondary`        | Secondary button fill                                       |
| `accent`           | **Neutral** hover/selected fill (shadcn naming)             |

### Accent strategy

There is **one color accent, `brand`**: a warm amber (`oklch(0.80 0.12 70)` dark,
`oklch(0.52 0.13 55)` light), plus `brand-muted` for tinted backgrounds. Status colors are
separate and only appear when they carry meaning.

| Token         | Use it for                                                                                                                                               | Don't use it for                               |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `brand`       | The single most important action on a student screen ("Start session"), active-nav marker, highlight dot, "needs attention" badges, the highlighted stat | Ordinary buttons, headings, large areas, links |
| `success`     | Positive trends, "on track" / "active" status                                                                                                            | Decoration, confirmation of every action       |
| `destructive` | Errors, invalid fields, destructive actions, negative trends                                                                                             | Warnings that aren't errors                    |

Rules:

- At most **one brand-colored button per screen**. The default main action is the monochrome
  `primary` button.
- Brand marks _selection and attention_ in small doses: a 2px bar, a 6px dot, a badge.
- Trend color follows meaning, not direction: lower resting heart rate is `good`.
- There is no separate warning color. Use `brand` for "needs attention".

## Typography

Geist (variable, self-hosted via `@fontsource-variable/geist`; no third-party font requests).

| Role               | Classes                                                      |
| ------------------ | ------------------------------------------------------------ |
| Display            | `text-4xl sm:text-5xl font-semibold tracking-tight`          |
| Page title (h1)    | `text-2xl sm:text-3xl font-semibold tracking-tight`          |
| Card title         | `text-base font-semibold tracking-tight`                     |
| Section title (h2) | `text-base font-semibold tracking-tight`                     |
| Body               | `text-sm` (coach), `text-sm`–`text-base` (student)           |
| Secondary          | `text-sm text-muted-foreground`                              |
| Eyebrow            | `eyebrow` utility: uppercase `text-xs`, wide tracking, muted |
| Metrics            | `text-3xl font-semibold tabular-nums`                        |

- Use `tabular-nums` wherever numbers line up or change (loads, reps, metrics, times).
- Use `text-balance` on headings and `text-pretty` on short paragraphs.
- Only two weights: `font-medium` (labels, list titles) and `font-semibold` (titles, metrics).

## Spacing

Tailwind's 4px scale, used in a few consistent steps:

| Step          | Where                                                  |
| ------------- | ------------------------------------------------------ |
| `gap-1.5`–`2` | Label ↔ field, title ↔ description                     |
| `gap-3`–`4`   | Items in a grid of cards, section title ↔ content      |
| `p-5`–`6`     | Inside cards and panels (`Card` uses `px-6 py-6`)      |
| `gap-8`–`10`  | Between sections of a page (`<Page>` uses `gap-10`)    |
| `gap-16`      | Between major blocks of long pages (showcase, landing) |

## Radius

`--radius` is `0.75rem`. **The rounder the shape, the more interactive it is.**

| Class          | Use                                       |
| -------------- | ----------------------------------------- |
| `rounded-full` | Buttons, tabs, badges, avatars, nav pills |
| `rounded-lg`   | Form fields, sidebar items                |
| `rounded-xl`   | Cards, lists, stat cards, empty states    |
| `rounded-2xl`  | Dialogs                                   |

## Borders and elevation

- Separate surfaces with **1px low-contrast borders** first and shadows second.
- `shadow-panel` (cards): a hairline inner highlight plus a tiny drop shadow in dark mode.
- `shadow-overlay`: dialogs and menus only.
- Sticky bars use `bg-background/85 backdrop-blur-md` and a bottom or top border.

## Interaction states

| State    | Treatment                                                                                  |
| -------- | ------------------------------------------------------------------------------------------ |
| Hover    | Fill to `accent` (ghost, rows, nav) or `border-strong` (outlines, fields, cards)           |
| Active   | Buttons scale to `0.98`                                                                    |
| Focus    | 2px `ring` outline, offset 2px (`focus-ring` utility, or the global `:focus-visible` rule) |
| Selected | `accent` or `muted` fill, plus a `brand` marker in navigation                              |
| Disabled | `opacity-40` (buttons) / `opacity-50` (fields), no pointer events                          |
| Invalid  | `aria-invalid` sets a `destructive` border; put the message below in `text-destructive`    |

Never remove an outline without replacing it with an equally visible focus style.

## Components

Primitives in `src/components/ui/` (shadcn/ui-based, restyled with our tokens):

| Component                                                                  | Notes                                                                                                                                                                                                  |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`                                                                   | Variants: `default` (primary), `brand`, `secondary`, `outline`, `ghost`, `destructive`, `link`. Sizes: `sm`, `default`, `lg` (student touch targets), `icon`, `icon-sm`. `asChild` to render a `Link`. |
| `Input`, `Textarea`, `Select`, `Label`                                     | Share `field-styles.ts`. Put the label above and help or error text below, linked with `aria-describedby`.                                                                                             |
| `Card` (+ `Header`, `Title`, `Description`, `Action`, `Content`, `Footer`) | The default panel. `CardAction` sits top-right in the header.                                                                                                                                          |
| `Badge`                                                                    | `neutral` (default), `outline`, `brand`, `success`, `destructive`; `dot` for status.                                                                                                                   |
| `Tabs`                                                                     | Pill tabs, for switching views inside a page, not for navigation between pages.                                                                                                                        |
| `Dialog`                                                                   | Short, focused tasks. Put the primary action last in the footer.                                                                                                                                       |
| `Avatar`                                                                   | Initials until profiles have photos.                                                                                                                                                                   |
| `Separator`                                                                | Rarely needed: prefer `divide-y` or borders.                                                                                                                                                           |

Patterns in `src/components/`:

| Pattern          | Use                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------- |
| `Page`           | Root of every page inside a shell; sets the vertical rhythm.                           |
| `PageHeader`     | Eyebrow + h1 + description + actions. One per page.                                    |
| `Section`        | A titled block (`h2`, optional description and action). A page is a stack of sections. |
| `StatCard`       | One metric: label, value, unit, trend (`good` sets the color), hint, `highlight`.      |
| `List`/`ListRow` | Rows of people, sessions or events. A `to` prop makes the whole row a link.            |
| `EmptyState`     | Explains what will appear and how, with an optional action.                            |
| `ThemeToggle`    | Theme switch, already present in each shell.                                           |
| `BrandMark`      | Wordmark used by every shell.                                                          |

Adding a component: run `pnpm dlx shadcn@latest add <name>` from `apps/web`, then **check the
generated file**. The CLI has been seen importing `cn` from an npm package called `cn` (and
installing it) instead of `@/lib/utils`. Replace that import, remove the package, swap
`dark:` overrides and raw colors for tokens, and add the component to `/dev/ui`.

## Layout: Coach Portal vs Student App

|               | Coach Portal (`/coach`, `CoachLayout`)                                                    | Student App (`/student`, `StudentLayout`)                                |
| ------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Priority      | Desktop-first                                                                             | Mobile-first                                                             |
| Navigation    | 16rem sidebar (`lg` and up). Below `lg`, a sticky top bar with a scrollable underline nav | Sticky top bar + fixed bottom tab bar (4 items), safe-area aware         |
| Content width | `max-w-6xl`, `px-4 → lg:px-10`                                                            | One `max-w-md` column, `px-5`; stays phone-width on desktop              |
| Density       | Grids (`grid-cols-2 lg:grid-cols-4` stats, 3:2 two-column sections), `text-sm` rows       | Single column, large cards, `size="lg"` primary action, generous spacing |
| Active nav    | `accent` fill + 2px brand bar                                                             | Bolder icon + brand dot                                                  |

A new page plugs in by adding a route under `/coach` or `/student` in `src/routes/routes.tsx`
and returning `<Page><PageHeader …/>…sections…</Page>`. Nav items live at the top of each
layout file.

Public and internal pages (landing, 404, `/dev/ui`) use `RootLayout`.

## Not designed yet

- Data tables, filters, sorting and pagination for the coach.
- Workout logging interactions (set entry, rest timer, steppers, swipe gestures).
- Charts and progress visualizations.
- Toasts, loading skeletons and error pages beyond the 404.
- Forms at scale: validation patterns, multi-step questionnaires.
- Responsive navigation drawer for the coach on tablets (the top bar covers it for now).
- Branding: final name, logo, marketing site.
- Motion guidelines beyond the short fades and press scale used today.
- PWA install, splash screens and icons.
