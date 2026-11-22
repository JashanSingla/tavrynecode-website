import { LINKS } from '../data'
import { formatBytes, getPortableSize, useRelease } from '../release'
import { ArrowUpRight } from './Icons'

export function Weight() {
  const release = useRelease()
  const a = release.assets
  const portableSize = getPortableSize(release)
  const [value, unit = 'MB'] = portableSize.split(' ')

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
      label: 'Universal DMG',
      platform: 'macOS 11+ · Intel & Apple Silicon',
      asset: a.macosDmg,
    },
    {
      label: 'Application ZIP',
      platform: 'macOS 11+ · Intel & Apple Silicon',
      asset: a.macosZip,
    },
    {
      label: 'Debian package',
      platform: 'Debian 12 / Ubuntu 22.04+ · x64',
      asset: a.linuxDeb,
    },
    {
      label: 'AppImage',
      platform: 'Linux x64',
      asset: a.linuxAppImage,
    },
    {
      label: 'Portable tarball',
      platform: 'Linux x64',
      asset: a.linuxTarball,
    },
  ].filter((row) => Boolean(row.asset))

  return (
    <section className="section weight" id="weight" aria-labelledby="weight-title">
      <div className="shell">
        <div className="section-head section-head--bone">
          <p className="label">01 / Weight</p>
          <div className="section-head__body">
            <h2 className="h2" id="weight-title">
              A lightweight code editor that is the executable.
            </h2>
            <p className="lede">
              Tavryne Code is a native Rust code editor and a lightweight VS Code alternative for
              developers who want a portable code editor in one binary instead of a browser engine.
              No Electron, no Chromium, no Node.js, no package manager to satisfy. The editor,
              terminal, syntax engine, formatter and run integration ship together.
            </p>
          </div>
        </div>

        <div className="weight__grid">
          <div className="weight__lead">
            <p className="weight__caption">Portable Windows build</p>
            <p className="weight__number">
              <span>{value}</span>
              <span className="weight__unit">{unit}</span>
            </p>
            <p className="weight__note">
              Extract the ZIP and run the executable. Settings stay beside it when portable mode
              is on.
            </p>

            <dl className="weight__stats">
              <div className="weight__stat">
                <dt>Browser engines</dt>
                <dd>0</dd>
              </div>
              <div className="weight__stat">
                <dt>JS runtimes</dt>
                <dd>0</dd>
              </div>
              <div className="weight__stat">
                <dt>Binary</dt>
                <dd>1</dd>
              </div>
              <div className="weight__stat">
                <dt>Languages</dt>
                <dd>16</dd>
              </div>
            </dl>
          </div>

          <div className="weight__table-wrap">
            <div className="weight__table-head" aria-hidden="true">
              <span>Build</span>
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
              Sizes read from the {release.tag} release assets.{' '}
              <a href={release.htmlUrl} target="_blank" rel="noreferrer">
                Release notes
              </a>
              {' · '}
              <a href={LINKS.releases} target="_blank" rel="noreferrer">
                All releases
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
