import { HERO_THEME } from '../data'
import { EditorWindow } from './EditorWindow'

const FEATURES = [
  {
    title: 'Fast native editing',
    body: 'Built on GPUI with a Rust core. Scrolling, typing, and search stay responsive.',
  },
  {
    title: 'Find, replace, and navigate',
    body: 'Workspace search, command palette, quick file navigation, and multi-tab workflow.',
  },
  {
    title: 'Git and project tools',
    body: 'Source control, commit graph, project manifests, and WSL2-friendly workflows.',
  },
  {
    title: 'Terminal where you work',
    body: 'An integrated multi-tab terminal with clickable errors and run/stop shortcuts.',
  },
  {
    title: 'Built for real files',
    body: 'Open code, configs, previews, and special file types without making the app heavy.',
  },
]

export function Editing() {
  return (
    <section className="section" id="editing" aria-labelledby="editing-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">03 / Editor</p>
          <div className="section-head__body">
            <h2 className="h2" id="editing-title">
              The everyday editor, without the browser engine.
            </h2>
            <p className="lede">
              Tavryne Code keeps the core editing experience sharp: fast startup, low memory,
              native UI, and the tools you actually use while building software. A lightweight
              code editor in Rust that still feels complete.
            </p>
          </div>
        </div>

        <div className="editing__grid">
          <ul className="feature-list">
            {FEATURES.map((feature, index) => (
              <li key={feature.title}>
                <span className="feature-list__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="editor-slot">
            <EditorWindow
              theme={HERO_THEME}
              variant="feature"
              showSidebar
              showTerminal={false}
              showFind
              showMinimap
              showCrumbs
            />
          </div>
        </div>
      </div>
    </section>
  )
}
