import { LANGUAGES } from '../data'

const GROUPS = [
  {
    index: '01',
    title: '200+ languages',
    body: 'Syntax highlighting powered by a fast native highlighting engine. Common languages, configs, scripts, and docs feel at home.',
    items: LANGUAGES,
  },
  {
    index: '02',
    title: 'Extensions and icon themes',
    body: 'Install VS Code extensions for icons, themes, AI, and more. Use Material icons or bring the look you already know.',
    items: [
      { name: 'VS Code extensions', color: '#93b6dc' },
      { name: 'Theme support', color: '#d6aa7c' },
      { name: 'Icon themes', color: '#92c79a' },
      { name: 'Material icons', color: '#7cc7ef' },
      { name: 'Open VSX', color: '#c29466' },
      { name: 'Custom settings', color: '#aaa59b' },
    ],
  },
  {
    index: '03',
    title: 'Files beyond plain text',
    body: 'Built-in viewers and tools for the files projects actually contain, from terminals and git to previews and structured data.',
    items: [
      { name: 'Terminal', color: '#92c79a' },
      { name: 'Git graph', color: '#d6aa7c' },
      { name: 'WizTree map', color: '#7cc7ef' },
      { name: 'PDF / Office', color: '#e8b06a' },
      { name: 'SQLite', color: '#9fb6ec' },
      { name: 'Images / ZIP', color: '#dc8f83' },
    ],
  },
]

export function Details() {
  return (
    <section className="section details" id="languages" aria-labelledby="details-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">04 / Languages & extensions</p>
          <div className="section-head__body">
            <h2 className="h2" id="details-title">
              Speak your stack.
            </h2>
            <p className="lede">
              Tavryne Code covers the everyday languages and tools developers use, with a native
              core that keeps the editor quick even as projects grow.
            </p>
          </div>
        </div>

        <div className="details__grid">
          {GROUPS.map((group) => (
            <article className="details__col" key={group.title}>
              <p className="details__index">{group.index}</p>
              <h3>{group.title}</h3>
              <p>{group.body}</p>
              <ul className="details__langs">
                {group.items.map((item) => (
                  <li key={item.name} style={{ ['--dot' as string]: item.color }}>
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
