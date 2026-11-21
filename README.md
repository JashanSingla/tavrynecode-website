# Tavryne Code — website

Marketing site for [Tavryne Code](https://github.com/pjprogrammers/tavrynecode), a native Rust code editor shipped as a single binary.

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

## Deployment

The site is deployed on Vercel at [tavrynecode.vercel.app](https://tavrynecode.vercel.app).

Vercel project settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Content rules

- The latest release tag, assets, sizes, checksums, and publish date are read from the GitHub Releases API at runtime. `src/release.tsx` contains the checked-in v1.1.1 fallback used when the API is unavailable.
- Download sizes are formatted from the actual release asset byte sizes.
- No invented benchmarks, testimonials, customer logos, or press coverage.
- Windows builds are unsigned and the macOS build is not notarized. The download section states this plainly.
- Interface previews are authored demonstrations of the real feature set, not screenshots of the app.

## Structure

```text
src/
  components/      Page sections and the editor preview
  data.ts          Links, themes, languages, platform metadata
  release.tsx      GitHub release fetching and fallback data
  styles.css       Full visual system and responsive rules
public/
  fonts/                Self-hosted Manrope and JetBrains Mono
  favicon.svg           Site mark and favicon (native-core hexagon)
  favicon.ico           16/32/48 fallback
  apple-touch-icon.png  Opaque 180px iOS icon
  icon-192.png          Android/PWA icon
  icon-512.png          High-resolution PWA icon
  site.webmanifest      Browser icon metadata
  tavryne.svg           Site mark used by the header and footer
docs/
  hero-editor/     Full editor-window reference for the hero UI
```

## Favicon

`public/favicon.svg` is the site's original symbol mark: a safety-orange hexagon core around an Obsidian-green prompt chevron, set on the graphite ground. It is drawn on a 32×32 viewBox with four shapes, no gradients and no letterforms, and stays legible at 16×16. The header and footer use the same mark (`public/tavryne.svg`).

The package follows the favicon-gen skill: `favicon.ico` with 16, 32 and 48px frames, an opaque 180px `apple-touch-icon.png`, full-bleed 192px and 512px icons for Android/PWA, and `site.webmanifest`. The manifest icons use a solid graphite ground so Android's adaptive mask has no transparent gaps.

## Editor UI reference

`docs/hero-editor/hero-editor.png` is the full 1180 × 600 editor window used by the hero, captured at 1× from the live component. The source of truth is `src/components/EditorWindow.tsx` for structure and `src/styles.css` for the editor styles. The folder also contains a self-contained HTML reference, `tokens.json`, `icons.svg`, and a non-compiled `egui-reference.rs` skeleton. The reference exists so the same interface can be recreated in the native Rust/egui application without reverse-engineering the marketing page.

## Fonts

Manrope and JetBrains Mono are distributed under the SIL Open Font License 1.1. The site self-hosts the latin and latin-ext subsets in `public/fonts/`.
