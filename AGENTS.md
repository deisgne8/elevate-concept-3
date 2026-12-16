# Repository Guidelines

## Project Structure & Module Organization

This repository contains the Elevate premium real-estate landing page. Keep the runnable site at the repository root:

- `index.html` — semantic page structure, metadata, and content.
- `styles.css` — shared design tokens, layout, responsive styles, and motion.
- `script.js` — small vanilla JavaScript interactions such as navigation and menus.
- `assets/` — approved Elevate logos, fonts, photography, and other media. Keep original files organized by type where practical. Banner imagery currently includes `assets/initial-luxury-interior.png` for the initial image box and `assets/final-development.png` for the final full-banner state; add future landing-page images and content assets here and reference them with relative paths.
- `docs/` — supporting design notes or implementation decisions only when needed.

Do not commit downloaded build output, temporary screenshots, or source files containing credentials.

## Build, Test, and Development Commands

The site is intentionally buildless and should run without a framework or dependency install.

- `python3 -m http.server 8000` — serves the repository locally at `http://localhost:8000`.
- `npx serve .` — alternative local static server when Node.js is available.
- `git diff --check` — catches whitespace errors before review.

Open the local URL in a browser and verify desktop, tablet, and mobile layouts after visual changes.

## Coding Style & Naming Conventions

Use semantic HTML5 elements and two-space indentation. Prefer reusable class names such as `.section`, `.eyebrow`, and `.site-header`; use kebab-case for CSS classes and JavaScript variables/functions. Keep styling in `styles.css` rather than adding large inline style blocks. Use CSS custom properties for brand colours, typography, spacing, and motion values. Use vanilla JavaScript only unless the project requirements explicitly change.

Respect the existing Elevate palette, logo proportions, and editorial visual language. Include meaningful `alt` text, visible focus states, keyboard-friendly controls, and a `prefers-reduced-motion` fallback.

## Testing Guidelines

There is no automated test framework yet. Before submitting changes, validate HTML structure, inspect the browser console, test navigation and menu interactions with keyboard and touch, and check responsive behaviour at common viewport widths. Confirm that images load, links resolve, and no horizontal overflow is introduced.

## Commit & Pull Request Guidelines

Use short imperative commit subjects, for example `Add philosophy section` or `Refine mobile navigation`. Keep commits focused. Pull requests should include a concise summary, testing steps, responsive screenshots for visual changes, and notes about any placeholder assets or content still awaiting approval.

## Asset and Content Safety

Use only approved Elevate content and imagery. Clearly mark placeholders and never invent development names, awards, biographies, amenities, or project claims. Keep secrets and private source materials out of the repository.
