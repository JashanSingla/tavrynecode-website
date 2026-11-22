import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks'
import { PlayIcon, StopIcon, TerminalIcon } from './Icons'

type RunState = 'idle' | 'running' | 'done' | 'stopped'

const OUTPUT = [
  { text: 'Compiling main.rs', tone: 'muted' },
  { text: 'Running main.rs', tone: 'muted' },
  { text: 'Hello from Tavryne Code', tone: 'text' },
  { text: 'Process finished with exit code 0', tone: 'ok' },
]

export function CodeRun() {
  const reduced = useReducedMotion()
  const [state, setState] = useState<RunState>('idle')
  const [visible, setVisible] = useState(0)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const run = () => {
    clearTimers()
    setState('running')
    setVisible(0)

    if (reduced) {
      setVisible(OUTPUT.length)
      setState('done')
      return
    }

    OUTPUT.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setVisible(index + 1)
          if (index === OUTPUT.length - 1) setState('done')
        }, 380 + index * 340),
      )
    })
  }

  const stop = () => {
    clearTimers()
    setState('stopped')
  }

  const reset = () => {
    clearTimers()
    setState('idle')
    setVisible(0)
  }

  const running = state === 'running'

  return (
    <section className="section run" id="coderun" aria-labelledby="run-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">07 / CodeRun</p>
          <div className="section-head__body">
            <h2 className="h2" id="run-title">
              Run the file you are editing.
            </h2>
            <p className="lede">
              CodeRun is Tavryne Code's built-in run integration. It installs on first use,
              verified against the release checksum. Run saves the active file and executes it in
              the integrated terminal.
            </p>
          </div>
        </div>

        <div className="run__grid">
          <div className="run__copy">
            <div className="run__keys">
              <span className="run__key">
                <kbd>Ctrl</kbd>
                <kbd>F5</kbd>
                Run
              </span>
              <span className="run__key">
                <kbd>Shift</kbd>
                <kbd>F5</kbd>
                Stop
              </span>
            </div>

            <ul className="run__points">
              <li>Automatic verified install from the latest CodeRun release.</li>
              <li>Run with arguments, or stop a process that will not finish.</li>
              <li>Works from the Run button or Ctrl+F5.</li>
            </ul>
          </div>

          <div className="run-term">
            <div className="run-term__bar">
              <span className="run-term__title">
                <TerminalIcon size={13} />
                coderun
              </span>
              <div className="run-term__actions">
                {(state === 'done' || state === 'stopped') && (
                  <button className="run-term__reset" type="button" onClick={reset}>
                    Reset
                  </button>
                )}
                <button
                  className={`run-term__btn ${running ? 'run-term__btn--stop' : ''}`}
                  type="button"
                  onClick={running ? stop : run}
                  aria-label={running ? 'Stop the run' : 'Run main.rs'}
                >
                  {running ? <StopIcon size={13} /> : <PlayIcon size={13} />}
                  {running ? 'Stop' : state === 'done' ? 'Run again' : 'Run'}
                </button>
              </div>
            </div>

            <div className="run-term__body" aria-live="polite">
              <div className="run-term__line">
                <span className="run-term__prompt">$</span> coderun /workspace/main.rs
              </div>
              {OUTPUT.slice(0, visible).map((line) => (
                <div key={line.text} className={`run-term__line run-term__line--${line.tone}`}>
                  {line.text}
                </div>
              ))}
              {state === 'idle' && (
                <div className="run-term__line run-term__line--muted">
                  Press Run to execute the active file.
                </div>
              )}
              {state === 'stopped' && (
                <div className="run-term__line run-term__line--stop">^C process terminated</div>
              )}
              {(running || state === 'idle') && (
                <div className="run-term__line">
                  <span className="run-term__prompt">$</span> <span className="run-term__caret" />
                </div>
              )}
            </div>

            <div className="run-term__foot">
              <span>
                exit code{' '}
                {state === 'done' ? '0' : state === 'stopped' ? '130' : '—'}
              </span>
              <span>
                {running
                  ? 'running'
                  : state === 'done'
                    ? 'finished'
                    : state === 'stopped'
                      ? 'stopped'
                      : 'ready'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
