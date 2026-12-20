import { LINKS } from '../data'
import { formatBytes, useRelease } from '../release'
import { ArrowUpRight } from './Icons'

export function Weight() {
  const release = useRelease()
  const a = release.assets

  const rows = [
    {
      label: 'Installer',
      platform: 'Windows 10/11 · x64',
      asset: a.windowsInstaller,
    },
    {
      label: 'Portable ZIP',
      platform: 'Windows 10/11 · x64',
      asset: a.windowsZip,
    },
    {
      label: 'macOS build',
      platform: 'macOS · Apple Silicon & Intel',
      asset: a.macosDmg ?? a.macosZip,
    },
    {
      label: 'Linux package',
      platform: 'Linux · x64',
      asset: a.linuxDeb ?? a.linuxTarball ?? a.linuxAppImage,
    },
  ].filter((row) => Boolean(row.asset))

  return (
    <section className="section weight" id="weight" aria-labelledby="weight-title">
      <div className="shell">
        <div className="section-head section-head--bone">
          <p className="label">01 / Performance</p>
          <div className="section-head__body">
            <h2 className="h2" id="weight-title">
              Lightweight by design. Fast by benchmark.
            </h2>
            <p className="lede">
              Tavryne Code is a native Rust GPUI code editor. No Electron, no Chromium,
              no web runtime. That means fast startup, low idle memory, and a download that
              feels closer to a tool than an app platform.
            </p>
          </div>
        </div>

        <div className="weight__grid">
          <div className="weight__lead">
            <p className="weight__caption">Windows benchmark (idle, no file open)</p>
            <p className="weight__number">
              <span>3.2</span>
              <span className="weight__unit">MiB RAM</span>
            </p>
            <p className="weight__note">
              Measured on Windows 11 with the same benchmark setup used in the project README.
              Lower is better.
            </p>

            <dl className="weight__stats">
              <div className="weight__stat">
                <dt>Open + display file</dt>
                <dd>340 ms</dd>
              </div>
              <div className="weight__stat">
                <dt>Disk size</dt>
                <dd>22.1 MiB</dd>
              </div>
              <div className="weight__stat">
                <dt>CPU while idle</dt>
                <dd>0.05%</dd>
              </div>
              <div className="weight__stat">
                <dt>Editor processes</dt>
                <dd>1</dd>
              </div>
            </dl>
          </div>

          <div className="weight__table-wrap">
            <div className="weight__table-head" aria-hidden="true">
              <span>Latest build</span>
              <span>Size</span>
            </div>
            <div className="weight__table">
              {rows.map((row) =>
                row.asset ? (
                  <a
                    className="weight__row"
                    key={row.label}
                    href={row.asset.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="weight__row-main">
                      <span className="weight__row-label">{row.label}</span>
                      <span className="weight__row-platform">{row.platform}</span>
                    </span>
                    <span className="weight__row-size">{formatBytes(row.asset.size)}</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : null,
              )}
            </div>
            <p className="weight__source">
              Sizes come from the latest {release.tag} release assets.{' '}
              <a href={release.htmlUrl} target="_blank" rel="noreferrer">
                Release notes
              </a>
              {' · '}
              <a href={LINKS.releases} target="_blank" rel="noreferrer">
                All releases
              </a>
              {' · '}
              <a href={LINKS.repo} target="_blank" rel="noreferrer">
                Benchmark details
              </a>
            </p>
          </div>

          <div className="weight__compare" aria-label="Tavryne Code compared with common editor choices">
            <p className="weight__compare-title">Why developers look for a VS Code alternative</p>
            <ul className="weight__compare-list">
              <li><strong>Need lower RAM use?</strong> Tavryne Code is a lightweight code editor in Rust with ~3.2 MiB idle RAM on our Windows benchmark.</li>
              <li><strong>Want native speed?</strong> Built with Rust + GPUI, not Electron or Chromium.</li>
              <li><strong>Still need real tools?</strong> AI agents, terminal, Git, themes, icons, extensions, and 200+ languages are built in.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
