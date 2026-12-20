const LINES = [
  { prompt: true, text: 'cargo run --release' },
  { text: '   Compiling tavrynecode v0.1.0', tone: 'muted' },
  { text: '    Finished release [optimized] in 8.42s', tone: 'ok' },
  { text: '     Running target/release/tavrynecode', tone: 'muted' },
  { text: '', tone: 'text' },
  { prompt: true, text: 'git status --short' },
  { text: ' M src/workbench.rs', tone: 'text' },
  { text: ' M src/agent.rs', tone: 'text' },
  { text: '?? src/wiztree.rs', tone: 'muted' },
  { prompt: true, text: '' },
]

export function Terminal() {
  return (
    <section className="section terminal" id="terminal" aria-labelledby="terminal-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">05 / Terminal & tools</p>
          <div className="section-head__body">
            <h2 className="h2" id="terminal-title">
              Terminal, Git, and a disk map. Built in.
            </h2>
            <p className="lede">
              Run commands, inspect source control, and find what is eating disk space without
              leaving the editor. Tavryne Code keeps the useful tools close.
            </p>
          </div>
        </div>

        <div className="terminal__grid">
          <div className="terminal__copy">
            <ul className="terminal__facts">
              <li className="terminal__fact">
                <span aria-hidden="true">01</span>
                <p>
                  <strong>Integrated terminal.</strong> Multi-tab shell with clickable file:line
                  errors and normal keyboard shortcuts.
                </p>
              </li>
              <li className="terminal__fact">
                <span aria-hidden="true">02</span>
                <p>
                  <strong>Git in the workflow.</strong> Source control, commit graph, and
                  incoming changes without switching apps.
                </p>
              </li>
              <li className="terminal__fact">
                <span aria-hidden="true">03</span>
                <p>
                  <strong>WizTree disk analyzer.</strong> A built-in treemap for disk usage, plus
                  <code className="terminal__inline">@wiztree</code> context agents can use.
                </p>
              </li>
            </ul>
          </div>

          <div
            className="term"
            role="img"
            aria-label="Tavryne Code integrated terminal showing cargo run and git status"
          >
            <div className="term__bar" aria-hidden="true">
              <span className="term__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="term__title">terminal</span>
              <span className="term__tabs">
                <span className="term__tab is-active">terminal</span>
                <span className="term__tab">problems</span>
                <span className="term__tab">output</span>
              </span>
            </div>
            <div className="term__body" aria-hidden="true">
              {LINES.map((line, index) => (
                <div className={`term__line term__line--${line.tone ?? 'text'}`} key={index}>
                  {line.prompt && <span className="term__prompt">$ </span>}
                  {line.text}
                  {index === LINES.length - 1 && <span className="term__caret" />}
                </div>
              ))}
            </div>
            <div className="term__status" aria-hidden="true">
              <span>zsh</span>
              <span>Ctrl+`</span>
              <span>UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
