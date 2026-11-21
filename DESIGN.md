# Design notes

Tavryne Code is a native Rust editor, not a web app wrapped in a desktop shell. The site takes the same position: a graphite ground, one safety-orange action colour, a warm bone interval, and typography that can carry a page without illustrations.

The design system was built alongside the `taste-skill` and `ui-ux-pro-max` workflows, with Impeccable v4.10.0 used as the review pass for hierarchy, spacing and interaction details.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--ground` | `#18191b` | Page ground and dark sections |
| `--surface` | `#222427` | Raised panels, cards |
| `--ink` | `#eff0f1` | Primary text on dark |
| `--muted` | `#adafb4` | Running copy and secondary labels |
| `--muted-dim` | `#7f8186` | Metadata, separators |
| `--accent` | `#ff4a1f` | Primary action, active state, focal rules |
| `--accent-ink` | `#18191b` | Text on orange |
| `--bone` | `#e9e6de` | The single light interval (Weight) |
| `--bone-ink` | `#18191b` | Text on bone |
| `--bone-muted` | `#4a4842` | Secondary text on bone |
| `--bone-line` | `rgba(24, 25, 27, 0.16)` | Rules on bone |

Orange is reserved for action and state. It is not used as a decorative wash. The warm bone section interrupts the dark page exactly once, at the weight argument, so the 4.1 MB figure lands as a change of ground rather than another card.

## Type

- **Manrope** for display, headings, body and UI labels. Self-hosted variable subsets.
- **JetBrains Mono** for versions, sizes, paths, metadata, code and the editor.
- Display weight is 500. Live headings use tight tracking (`-0.035em`; `-0.045em` on the hero) and a `0.98`–`1.02` line height.
- Running copy is 16px on desktop with a 1.6–1.7 line height. Metadata is 9.5–11.5px mono with positive tracking.
- Type is fluid only where the layout needs it. The hero uses `clamp()` plus a mobile formula that keeps each sentence on one line from 320px up.

## Layout

- Content shell: `1240px`; wide shell: `1360px`; gutter: `clamp(20px, 4vw, 48px)`.
- Section labels sit in a narrow left column; headings and body occupy the wider right column. The same 12-column rhythm is used across sections.
- The nav uses the content shell, not the wide shell, so the wordmark and CTA align with section edges.
- The hero is one screen. The editor peeks above the fold on desktop and fades into the ground; the following section starts on the next screen.
- The footer fills the viewport on desktop, giving the closing line room. It collapses to content height on mobile.

## Components

- **Mark**: a safety-orange hexagon core around an Obsidian-green prompt chevron, on a graphite tile. The hexagon reads as a native binary/core; the chevron is the editor prompt. The header and footer use the mark (`public/tavryne.svg`), and the browser icon (`public/favicon.svg`) is the same geometry on a 32-unit grid. It uses four shapes, no gradients and no letterforms, and stays legible at 16×16. Raster fallbacks, the Apple touch icon and the Android/PWA icons are generated from the same vector.
- **Buttons**: one pill geometry. `48px` default and large, `40px` compact, all with a 14px label. Primary is orange fill; ghost is a 1px outline. The size suffix is `aria-hidden` so the accessible name stays the action.
- **Download rows**: build, platform and size are separate columns on wide screens; on mobile each row becomes a two-column layout with the file name hidden and the action pinned right.
- **Platform card**: the detected OS is stated only after desktop detection succeeds. Phones, tablets, iPadOS and ChromeOS get “Choose a build” rather than a guessed installer.
- **Editor mock**: a real DOM component with title bar, rail, explorer, tabs, breadcrumbs, gutter, code, minimap and status bar. Variants (`hero`, `feature`, `preview`) change density and visible chrome, not the information architecture.
- **Theme picker**: four real themes from the app. Midnight, Obsidian, Light and Ocean each swap the editor’s tokens. The picker is a tab list with roving focus.
- **CodeRun panel**: a small terminal with a working Run/Stop demo and a Reset state. It is a demonstration, not a claim about arbitrary language support.

## Motion

- One easing family: `cubic-bezier(0.2, 0.8, 0.2, 1)` for UI, `cubic-bezier(0.16, 1, 0.3, 1)` for entrances.
- The hero enters in a short stagger. Sections reveal once with `IntersectionObserver`; the observer is read-only for content, so nothing is hidden when scripts are off.
- Hover motion is limited to a 2px lift on buttons, a 2px arrow shift on download rows, and colour transitions. No scroll-jacking, no parallax, no looping decoration.
- `prefers-reduced-motion` removes transforms and shortens transitions to a near-instant state.

## Accessibility

- Every interactive control has a visible `:focus-visible` ring. On bone, the ring switches to orange for contrast; download rows also receive a tinted background.
- Primary actions are 44px or taller on touch layouts. Nav controls, download alternates, table actions, footer links and doc links have expanded hit areas.
- The editor and terminal mocks are marked as images where they are illustrative; interactive demos keep real button semantics and keyboard operation.
- Colour is never the only carrier of state: active themes use a left rule plus `aria-selected`, and the detected OS is named in text.

## Content rules

- Release tag, file names, asset sizes, checksums and publish date come from the GitHub Releases API, with a checked-in v1.1.1 fallback.
- No invented benchmarks, testimonials, customer logos, press mentions or uptime claims.
- Windows builds are described as unsigned; the macOS build is described as not notarized.
- Product claims map to the repository: Rust/egui, single binary, rope buffers, split panes, 16 embedded languages, 4 themes, portable-pty terminal, TOML config, portable mode, CodeRun, MIT.
- Interface previews are labelled illustrative.

## Hero editor reference

`docs/hero-editor/` preserves the hero editor as a structured reference for a native port: a 1180px PNG, standalone HTML, `tokens.json`, `icons.svg`, a README with measurements, and `egui-reference.rs` checked against egui 0.31. The React component remains the source of truth for structure; the reference exists so the same window can be rebuilt in Rust without reverse-engineering the marketing page.
