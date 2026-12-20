import type { KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import { LINKS, THEMES } from '../data'
import { EditorWindow } from './EditorWindow'
import { ArrowUpRight } from './Icons'

const CUSTOMIZE = [
  { label: 'Backgrounds', value: 'Screentone wallpaper, custom image, or a clean solid backdrop.' },
  { label: 'Glass', value: 'Liquid Glass mode for a softer, translucent workspace.' },
  { label: 'Icons', value: 'Built-in Material icons and VS Code icon theme support.' },
  { label: 'Layout', value: 'Dock panels left or right, tune the editor, and keep your setup portable.' },
]

export function Themes() {
  const [active, setActive] = useState(0)
  const theme = THEMES[active]
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()

    let next = index
    if (event.key === 'ArrowDown') next = (index + 1) % THEMES.length
    if (event.key === 'ArrowUp') next = (index - 1 + THEMES.length) % THEMES.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = THEMES.length - 1

    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="section themes" id="themes" aria-labelledby="themes-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">07 / Themes & backgrounds</p>
          <div className="section-head__body">
            <h2 className="h2" id="themes-title">
              Make it yours.
            </h2>
            <p className="lede">
              Seven built-in themes, custom backgrounds, icon themes, and glass effects. Tavryne
              Code can look calm, sharp, colorful, or minimal without losing speed.
            </p>
          </div>
        </div>

        <div className="themes__grid">
          <div className="themes__picker">
            <div
              className="theme-list"
              role="tablist"
              aria-label="Editor themes"
              aria-orientation="vertical"
            >
              {THEMES.map((item, index) => (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  type="button"
                  role="tab"
                  id={`theme-tab-${item.id}`}
                  aria-selected={index === active}
                  aria-controls="theme-preview"
                  tabIndex={index === active ? 0 : -1}
                  className="theme-option"
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span
                    className="theme-option__swatch"
                    style={{ background: item.colors.bg }}
                    aria-hidden="true"
                  >
                    <i style={{ background: item.colors.accent }} />
                  </span>
                  <span className="theme-option__name">{item.name}</span>
                  <span className="theme-option__meta">
                    {index === 0 ? 'Default' : item.colors.accent}
                  </span>
                </button>
              ))}
            </div>

            <p className="themes__desc" aria-live="polite">
              {theme.description}
            </p>
            <a
              className="themes__note"
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
            >
              More themes via VS Code extensions <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="themes__preview">
            <div
              className="editor-slot theme-swap"
              id="theme-preview"
              role="tabpanel"
              aria-labelledby={`theme-tab-${theme.id}`}
              key={theme.id}
            >
              <EditorWindow
                theme={theme}
                variant="preview"
                showSidebar={false}
                showTerminal={false}
                showFind={false}
                showMinimap={false}
                showCrumbs
              />
            </div>
            <div className="themes__customize">
              {CUSTOMIZE.map((item) => (
                <div className="themes__customize-item" key={item.label}>
                  <p className="themes__customize-label">{item.label}</p>
                  <p className="themes__customize-value">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
