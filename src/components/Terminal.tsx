import { TerminalIcon } from './Icons'

const LINES = [
  { prompt: true, text: 'git status --short' },
  { text: ' M crates/buffer/src/rope.rs', tone: 'text' },
  { text: ' M crates/editor/src/view.rs', tone: 'text' },
  { text: ' M crates/ui/src/status_bar.rs', tone: 'text' },
  { text: '?? docs/terminal.md', tone: 'muted' },
  { prompt: true, text: 'cargo run --release' },
  { text: '   Compiling tavryne v1.1.1', tone: 'muted' },
  { text: '    Finished release [optimized]', tone: 'muted' },
  { text: '     Running target/release/tavryne', tone: 'muted' },
  { text: 'Tavryne Code 1.1.1', tone: 'text' },
]

export function Terminal() {
  return (
    <section className="section terminal" id="terminal" aria-labelledby="terminal-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">04 / Terminal</p>
          <div className="section-head__body">
            <h2 className="h2" id="terminal-title">
              The terminal is in the window.
            </h2>
            <p className="lede">
              Built on portable-pty and alacritty_terminal. It starts lazily, runs independently,
              and never blocks the editor.
            </p>
          </div>
        </div>

        <div className="terminal__grid">
          <div className="terminal__copy">
            <ul className="terminal__facts">
              <li className="terminal__fact">
                <span aria-hidden="true">01</span>
                <p>
                  <strong>Tabs for terminal, problems and output.</strong> Keep the build output
                  where you can see it.
                </p>
              </li>
              <li className="terminal__fact">
                <span aria-hidden="true">02</span>
                <p>
                  <strong>Ctrl+J toggles the panel.</strong> The editor keeps its cursor and
                  scroll position.
                </p>
              </li>
              <li className="terminal__fact">
                <span aria-hidden="true">03</span>
                <p>
                  <strong>A real PTY.</strong> The shell runs in its own process, so a long build
                  does not freeze the UI.
                </p>
              </li>
            </ul>
          </div>

          <div
            className="term"
            role="img"
            aria-label="Tavryne Code integrated terminal showing git status and a cargo run command"
          >
            <div className="term__bar" aria-hidden="true">
              <span className="term__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="term__title">
                <TerminalIcon size={12} /> terminal
              </span>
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
                </div>
              ))}
              <div className="term__line">
                <span className="term__prompt">$ </span>
                <span className="term__caret" />
              </div>
            </div>
            <div className="term__status" aria-hidden="true">
              <span>zsh</span>
              <span>120 × 32</span>
              <span>UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
