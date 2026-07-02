# TODO (Auto-fix)

## Information gathered
- This folder is **not** a runnable React/TanStack project (no `package.json`).
- `HTML.html` / `TSX.html` contain **TSX/React code**, so they’re not directly runnable in a browser.
- `ts.ts` contains the data used by those TSX files (agents/properties/etc.).

## Plan
1. Convert TSX-like pages to **valid static HTML** using hardcoded data from `ts.ts`.
2. Keep styling by linking to `src.css` and adding minimal fallbacks where needed.

## Dependent files to edit
- `agents-static.html` (created)

## Followup steps
- Convert remaining TSX-like pages (at least `TSX.html` and/or `HTML.html`) into additional static pages.


