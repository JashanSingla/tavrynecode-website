import { HERO_THEME } from '../data'
import { EditorWindow } from './EditorWindow'

const FEATURES = [
  {
    title: 'Rope-backed buffers',
    body: 'Edits stay steady when the file stops being small.',
  },
  {
    title: 'Multiple cursors',
    body: 'Column selection, bracket matching, undo/redo and line movement.',
  },
  {
    title: 'Split panes',
    body: 'Two files in one window, with quick open and a command palette.',
  },
  {
    title: 'Find and replace',
    body: 'Document and workspace search with regex, case and whole-word toggles.',
  },
  {
    title: 'Git status',
    body: 'Modified files show in the explorer and the status bar.',
  },
]

export function Editing() {
  return (
    <section className="section editing" id="editing" aria-labelledby="editing-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">02 / Editing</p>
          <div className="section-head__body">
            <h2 className="h2" id="editing-title">
              A fast code editor with a full editing surface.
            </h2>
            <p className="lede">
              Rope-backed buffers, multiple cursors, split panes and find across the workspace.
              Tavryne Code keeps the parts you use all day in Rust, so the editing surface stays
              fast without a browser engine.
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
              showSidebar={false}
              showTerminal={false}
              showFind
              showMinimap={false}
              showCrumbs
            />
          </div>
        </div>
      </div>
    </section>
  )
}
