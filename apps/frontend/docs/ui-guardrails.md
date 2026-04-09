# UI Guardrails for MVP

This checklist keeps generated UI consistent, lightweight, and mobile-ready.

## Allowed building blocks

- Use design tokens from `app/globals.css` only (`--primary`, `--muted`, `--border`, etc.).
- Build screens from components in `components/ui` before adding one-off markup.
- Use variants first (`variant`, `size`, `state`) instead of custom class rewrites.
- Prefer `Card` + `Tabs` + `Dialog` + `Drawer` composition for dashboard/list/detail flows.

## Mobile-first defaults

- Start from a single column (`grid gap-4`) and scale up with `sm:` / `lg:`.
- Keep touch targets at least `44px` (`touch-target` utility).
- Primary actions must be visible without horizontal scrolling.
- Use `Drawer` for mobile actions and `Dialog` for desktop modal workflows.

## Accessibility checklist

- Every form input has a visible `<label>` linked by `htmlFor`.
- Interactive elements have focus states (`focus-visible:ring-2`).
- Icon-only actions include `aria-label` or screen-reader text.
- Do not rely on color alone for status (pair badges with labels/text).

## State checklist per view

- Loading: show `Skeleton` placeholders with approximate final shape.
- Empty: clear message + one primary CTA.
- Error: message with recovery action and technical details hidden by default.
- Success feedback: use toast notifications via `ToastProvider`.

## AI generation constraints

- Do not introduce new UI libraries without explicit decision.
- Do not add hard-coded hex colors in components; use tokenized classes.
- Do not bypass `cn()` utility for class merging in shared components.
- If a generated screen needs a new pattern, first add/extend a shared component.
