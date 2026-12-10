# Phase C — matching logo palette

29 November 2026. Local previews only; original project logos and live website unchanged.

Created two transparent SVG presentation variants using the existing horizontal logo as a lossless embedded source. A deterministic SVG color matrix recolors the mark to lime tones while retaining tonal depth and original alpha. A separate alpha-preserving color layer sets the original wordmark/tagline to ivory on dark backgrounds or deep teal on light backgrounds. No paths, typography, proportions or text are redrawn. These are raster-backed SVG presentation assets, not newly traced vector masters.

- `.local/phase-c/assets/logo-lime-dark.svg`: lime mark and `#F7FAEE` wordmark for teal/dark surfaces.
- `.local/phase-c/assets/logo-lime-light.svg`: lime mark and `#12323B` wordmark for white/light surfaces.
- Review: `http://127.0.0.1:4176/logo-review.html`.

Direction 02 homepage and `r2-*` previews reference these variants; direction 01 and production source assets retain blue originals. Logo dimensions remain 1324 × 227, so existing aspect-ratio/responsive rules remain valid. Rebuild with `node .local/phase-c/build-logo-variants.mjs`; direction-02 generators invoke it after regenerating their pages.

Review both backgrounds before production branding approval. Browser inspection remains affected by the previously reported tool initialization error; no fresh rendered verification is claimed. No logo is generated with substituted lettering or fake business marks.
