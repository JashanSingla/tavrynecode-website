const POINTS = [
  { key: 'F5', label: 'Run file', body: 'Run the active file and see output in the built-in terminal/panel.' },
  { key: 'Shift+F5', label: 'Stop', body: 'Stop the running task without leaving the editor.' },
  { key: 'Ctrl+,', label: 'Settings', body: 'Tune fonts, theme, layout, agent behavior, and editor options.' },
  { key: '0', label: 'Telemetry', body: 'No telemetry. Your code stays on your machine unless you use an AI provider.' },
]

export function Run() {
  return (
    <section className="section run" id="run" aria-labelledby="run-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">08 / Ready to work</p>
          <div className="section-head__body">
            <h2 className="h2" id="run-title">
              Small details. Big difference.
            </h2>
            <p className="lede">
              Tavryne Code includes the practical stuff: run shortcuts, configurable settings,
              project workflows, and a no-telemetry policy by default.
            </p>
          </div>
        </div>

        <div className="run__grid">
          {POINTS.map((point) => (
            <article className="run-card" key={point.label}>
              <p className="run-card__key">{point.key}</p>
              <h3>{point.label}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
