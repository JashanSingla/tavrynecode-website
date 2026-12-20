const LAYERS = [
  {
    name: 'UI',
    role: 'Native rendering',
    modules: ['GPUI', 'gpui-kit', 'Zed-style retained UI', 'GPU-accelerated'],
  },
  {
    name: 'CORE',
    role: 'Editor engine',
    modules: ['Rust', 'rope buffers', 'syntax highlighting', 'multi-tab workbench'],
  },
  {
    name: 'TOOLS',
    role: 'Built in',
    modules: ['ACP agents', 'terminal', 'git', 'WizTree', 'extensions', 'themes'],
  },
]

const POINTS = [
  { label: 'Memory Optimizer', value: 'Trims idle agent RAM on Windows and enables power saving.' },
  { label: 'Token Saver', value: 'Keeps agent replies, diffs, and tool output compact when you want it.' },
  { label: 'No runtime tax', value: 'No Electron, no Chromium, no Node.js, no bundled browser.' },
]

export function Architecture() {
  return (
    <section className="section architecture" id="architecture" aria-labelledby="architecture-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">06 / Built on GPUI</p>
          <div className="section-head__body">
            <h2 className="h2" id="architecture-title">
              Native all the way down.
            </h2>
            <p className="lede">
              Tavryne Code is written in Rust and rendered with GPUI. The interface, editor,
              terminal, and tools ship as one native app, so performance comes from the
              architecture, not from stripping features away.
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

        <div className="arch__points">
          {POINTS.map((point) => (
            <div className="arch__point" key={point.label}>
              <p className="arch__point-label">{point.label}</p>
              <p className="arch__point-value">{point.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
