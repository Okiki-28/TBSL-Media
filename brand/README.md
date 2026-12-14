# TBSL Media logo

A sun half-risen over the horizon: the beautiful side, still being found.

| File | Use |
|---|---|
| `logo.svg` | Main logo, sun beside the wordmark (site navigation) |
| `logo-stacked.svg` | Sun above the wordmark (footer, square spaces) |
| `logo-light.svg` | For dark backgrounds |
| `mark.svg` | The sun on its own |
| `favicon.svg` | App and browser icon |

Colours: green `#03532f`, gold `#c49a55`, light gold `#ddbf86`, cream `#fbf8f0`.
Type: TBSL in Newsreader SemiBold, MEDIA in Manrope Bold, both converted to outlines so no font is needed.

`build-logo.mjs` regenerates every file (`npm i opentype.js sharp @fontsource/newsreader @fontsource/manrope` next to it, then `node build-logo.mjs out`).
