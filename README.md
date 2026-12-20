# Tavryne Code — website

Marketing site for [Tavryne Code](https://github.com/JashanSingla/tavrynecode), a fast, lightweight native code editor built with Rust and GPUI.

Live site: [tavrynecode.vercel.app](https://tavrynecode.vercel.app)

## Stack

- Vite 8
- React 19
- TypeScript 5.9
- Hand-authored CSS in `src/styles.css`
- Self-hosted Manrope and JetBrains Mono (SIL Open Font License)

No UI kit, CSS framework, animation library, or 3D dependency. The production build is static HTML, CSS, and JavaScript.

## Development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Checks and build

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is written to `dist/`.

## Content rules

- Latest release tag/assets/sizes are read from the GitHub Releases API at runtime (`src/release.tsx` has a fallback).
- Performance claims should match the benchmark numbers published in the main Tavryne Code README.
- Do not mention internal codename projects; refer to the product as Tavryne Code only.
- Keep copy concrete: GPUI, Rust, low RAM, small disk footprint, AI agents, themes/backgrounds/icons, extensions.

## Structure

```text
src/
  components/      Page sections and UI previews
  data.ts          Links, themes, language/platform metadata
  release.tsx      GitHub release fetching and fallback data
  styles.css       Visual system and responsive rules
public/
  fonts/           Self-hosted Manrope and JetBrains Mono
  llms.txt         LLM summary
  llms-full.txt    Full LLM-friendly page content
```
