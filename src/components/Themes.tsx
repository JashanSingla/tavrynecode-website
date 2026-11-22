import type { KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import { LINKS, THEMES } from '../data'
import { EditorWindow } from './EditorWindow'
import { ArrowUpRight } from './Icons'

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
          <p className="label">06 / Themes</p>
          <div className="section-head__body">
            <h2 className="h2" id="themes-title">
              Four themes ship in the binary.
            </h2>
            <p className="lede">
              Tavryne Code ships four themes in the binary: Midnight, Obsidian, Light and Ocean.
              Drop a TOML theme into the themes folder and it appears in the picker.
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
                    {index === 0 ? 'Default' : item.colors.bg}
                  </span>
                </button>
              ))}
            </div>

            <p className="themes__desc" aria-live="polite">
              {theme.description}
            </p>
            <a
              className="themes__note"
              href={LINKS.themes}
              target="_blank"
              rel="noreferrer"
            >
              Themes are plain TOML <ArrowUpRight size={12} />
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
          </div>
        </div>
      </div>
    </section>
  )
}
