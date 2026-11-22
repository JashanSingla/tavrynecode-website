const LAYERS = [
  {
    name: 'UI',
    role: 'Rendering',
    modules: ['egui', 'eframe', 'glow', 'wgpu (optional)'],
  },
  {
    name: 'APP',
    role: 'Orchestration',
    modules: ['commands', 'config', 'sessions', 'coderun'],
  },
  {
    name: 'ENGINES',
    role: 'The work',
    modules: [
      'buffer',
      'editor',
      'syntax',
      'formatter',
      'filesystem',
      'terminal',
      'theme',
    ],
  },
]

export function Architecture() {
  return (
    <section className="section architecture" id="architecture" aria-labelledby="architecture-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">05 / Architecture</p>
          <div className="section-head__body">
            <h2 className="h2" id="architecture-title">
              No browser engine underneath.
            </h2>
            <p className="lede">
              Tavryne Code is a pure Rust code editor built as a stack of focused crates. The UI
              depends on the app core. The core depends on the engines. The editor, buffer, syntax,
              formatter, filesystem, terminal, theme, config, commands and CodeRun crates never
              import egui. Dependencies point down; rendering never leaks into the engines.
            </p>
          </div>
        </div>

        <div className="arch" role="list" aria-label="Tavryne Code architecture layers">
          <span className="arch__line" aria-hidden="true" />
          {LAYERS.map((layer) => (
            <div className="arch__row" role="listitem" key={layer.name}>
              <span className="arch__node" aria-hidden="true" />
              <span className="arch__layer">{layer.name}</span>
              <div className="arch__chips">
                {layer.modules.map((module) => (
                  <span className="arch__chip" key={module}>
                    {module}
                  </span>
                ))}
              </div>
              <span className="arch__role">{layer.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
