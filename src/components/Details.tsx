import { LANGUAGES, LINKS } from '../data'
import { ArrowUpRight } from './Icons'

export function Details() {
  return (
    <section className="section details" id="details" aria-labelledby="details-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">03 / Details</p>
          <div className="section-head__body">
            <h2 className="h2" id="details-title">
              A native code editor with a full toolkit.
            </h2>
            <p className="lede">
              Tavryne Code keeps the rest of the editor in the same download: language support,
              formatting, configuration and the parts that make a project feel like a project.
            </p>
          </div>
        </div>

        <div className="details__grid">
          <article className="details__col">
            <p className="details__index">01</p>
            <h3>16 embedded languages</h3>
            <p>
              Semantic syntax highlighting without a language server. Switch themes without
              re-parsing the file.
            </p>
            <ul className="details__langs">
              {LANGUAGES.map((language) => (
                <li key={language.name}>{language.name}</li>
              ))}
            </ul>
          </article>

          <article className="details__col">
            <p className="details__index">02</p>
            <h3>Format on save, preview the diff</h3>
            <p>
              Native formatters for JSON, TOML, YAML, Markdown and CSS/SCSS. Adapters for
              rustfmt, clang-format, black and prettier. Preview the change before it lands.
            </p>
            <p className="details__mono">
              rustfmt · clang-format · black · prettier
            </p>
          </article>

          <article className="details__col">
            <p className="details__index">03</p>
            <h3>Plain TOML, live reload</h3>
            <p>
              Settings and keybindings are TOML files. Portable mode keeps settings, themes,
              sessions and logs beside the executable.
            </p>
            <pre className="details__code" aria-label="Example settings.toml">
              <code>
                <span className="details__key">theme</span> = &quot;Obsidian&quot;{'\n'}
                <span className="details__key">portable</span> = true{'\n'}
                <span className="details__key">auto_save</span> = true
              </code>
            </pre>
            <a
              className="details__link"
              href={LINKS.portability}
              target="_blank"
              rel="noreferrer"
            >
              Portable mode docs <ArrowUpRight size={13} />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
