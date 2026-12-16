# Elevate Brand Design Notes

## Approved Colour Palette

Use `#181818` as the primary dark ink/background and `#F8E5CF` as the primary warm light/accent colour. Do not introduce unrelated interface colours; imagery may contain natural colour variation.

## Brand Font

The existing Elevate website uses the custom **Nord** type family.

- `Nord Medium` — primary headings and prominent brand statements.
- `Nord Regular` — navigation, body copy, buttons, labels, and interface text.
- `Nord Light` — lighter supporting/footer treatments.

The live site applies Nord consistently across its branded UI. The font files are not currently included in this repository, so the implementation uses `Nord` first with a system sans-serif fallback. Add the approved licensed font files under `assets/fonts/` when they are provided, then define them with `@font-face` while preserving the weights above.

Example:

```css
@font-face {
  font-family: "Nord";
  src: url("assets/fonts/Nord-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

The page should not introduce a second display family or use Google Fonts as a substitute once the approved Nord files are available.
