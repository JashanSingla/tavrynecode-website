# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript, hand-authored CSS, CSS keyframes for entrance motion. Chosen for a small static build, full control over layout and motion, and no framework runtime overhead on a page whose argument is lightness.

## Users

Developers on Windows 10/11, macOS 11+, and Linux x64 who want a capable desktop editor without a browser engine, a JavaScript runtime, or a large install. They evaluate tools quickly, care about startup, memory, keyboard-driven workflows, and portable configuration.

## Product Purpose

Tavryne Code is a native, Rust-first code editor shipped as a single binary. It provides rope-backed editing, multi-cursor and column selection, document and workspace find/replace, an integrated terminal, split editing, 16 embedded languages, native and external formatters with diff preview, Git status, portable mode, TOML configuration, and first-class CodeRun integration. Success means a developer can download it, open a project, and work without noticing the tool.

## Positioning

The editor is the executable. No Electron, no Chromium, no JavaScript frontend, no Node.js or Python runtime. The full portable Windows build is 4.1 MB and the universal macOS build is 9.5 MB. The mechanism is a first-party Rust stack: native egui/eframe rendering, rope-backed buffers, semantic syntax tokens, and a terminal built on `portable-pty` and `alacritty_terminal`.

## Operating Context

Downloaded from GitHub Releases as an installer, DMG, `.deb`, AppImage, or portable archive. Launched as `tavrynecode` from a terminal or from the OS. Settings live in platform config directories, or beside the executable in portable mode. Configuration is plain TOML with live reload. CodeRun is installed on first use and runs the active file in the integrated terminal.

## Capabilities and Constraints

- 16 embedded languages: Rust, C, C++, Python, Java, JavaScript, TypeScript, HTML, CSS, JSON, TOML, YAML, Markdown, Bash, SQL, R.
- Four built-in themes: Midnight, Obsidian, Light, Ocean; drop-in TOML themes.
- Rope-backed editing, multiple cursors, column selection, undo/redo, bracket matching, auto-close pairs, auto-indent, comment toggling, line duplication and movement.
- Document and workspace find/replace with literal and regex modes, case and whole-word toggles, gitignore-aware search, per-file preview.
- Integrated terminal, two-pane split editing, project explorer, quick open, command palette, go-to-line, status bar.
- Native formatters for JSON, TOML, YAML, Markdown, CSS/SCSS; adapters for `rustfmt`, `clang-format`, `black`, `prettier`; format-on-save and diff preview.
- Git status indicators, portable mode, TOML settings and keybindings with live reload.
- CodeRun install, discovery, run and stop.
- Builds are not code-signed on Windows and not signed or notarized on macOS for v1.1.1. The site must state this plainly.
- No published startup-time or memory benchmarks; do not invent them.
- No testimonials, customer logos, press, or pricing exist; do not fabricate them.

## Brand Commitments

- Name: Tavryne Code. Binary/launcher: `tavryne`, `tavrynecode`.
- Tagline: "Code without the weight. Built in Rust. Designed for developers."
- Existing mark: `assets/icons/tavryne.svg` from the product repository.
- License: MIT.
- Reference cited by the user: code.visualstudio.com, as a craft bar rather than a visual world to copy.
- The site must remain truthful about unsigned builds and real download sizes.

## Evidence on Hand

- Product repository: https://github.com/pjprogrammers/tavrynecode
- Releases: https://github.com/pjprogrammers/tavrynecode/releases/tag/v1.1.1
- Real download sizes from the v1.1.1 README: Windows installer 5.1 MB, Windows portable ZIP 4.1 MB, macOS universal DMG 9.5 MB, macOS universal ZIP 8.8 MB, Debian package 4.6 MB, Linux AppImage 6.2 MB, Linux tarball 5.7 MB.
- No product screenshots ship in the repository. The site's editor interface is an authored, clearly synthetic demonstration of the real feature set, not a photograph of the app.

## Product Principles

1. Lightness is the argument: every claim should reduce to a smaller install, fewer layers, or less waiting.
2. Show the editor working; do not describe it in abstractions.
3. Native means no borrowed chrome: the site should feel engineered for this binary, not assembled from a SaaS kit.
4. Tell the truth about tradeoffs, including unsigned builds and platform limits.
5. The tool gets out of the way; the site should make the download obvious and then stop talking.

## Accessibility & Inclusion

- WCAG 2.2 AA: 4.5:1 body text contrast, visible keyboard focus, semantic landmarks, keyboard-operable controls.
- Respect `prefers-reduced-motion`: remove positional and 3D motion, keep opacity and color changes that aid comprehension.
- No hover-only information; all interactive demos have keyboard equivalents.
