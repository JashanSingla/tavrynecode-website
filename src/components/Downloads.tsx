import { LINKS, PLATFORM_META, PLATFORM_ORDER } from '../data'
import type { PlatformId } from '../data'
import { usePlatform } from '../hooks'
import { formatBytes, getPlatformDownloads, useRelease } from '../release'
import { ArrowUpRight, DownloadIcon, PlatformIcon } from './Icons'

const BUILD_LABELS: Record<PlatformId, { label: string; key: 'windowsInstaller' | 'windowsZip' | 'macosDmg' | 'macosZip' | 'linuxDeb' | 'linuxAppImage' | 'linuxTarball' }[]> = {
  windows: [
    { label: 'Installer', key: 'windowsInstaller' },
    { label: 'Portable ZIP', key: 'windowsZip' },
  ],
  macos: [
    { label: 'Universal DMG', key: 'macosDmg' },
    { label: 'Application ZIP', key: 'macosZip' },
  ],
  linux: [
    { label: 'Debian package', key: 'linuxDeb' },
    { label: 'AppImage', key: 'linuxAppImage' },
    { label: 'Portable tarball', key: 'linuxTarball' },
  ],
}

export function Downloads() {
  const release = useRelease()
  const platform = usePlatform()
  const checksums = release.assets.checksums?.url ?? LINKS.checksums
  const published = release.publishedAt
    ? new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(release.publishedAt))
    : ''
  const detected = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadLabel =
    platform === 'other' ? 'View release downloads' : `Download for ${PLATFORM_META[platform].name}`
  const warning =
    platform === 'windows'
      ? 'The Windows build is not code-signed. If Windows shows a SmartScreen warning, verify the '
      : platform === 'macos'
        ? 'The macOS build is not notarized. If macOS blocks the app, verify the '
        : 'The Windows builds are not code-signed and the macOS build is not notarized. Verify the '

  return (
    <section className="section downloads" id="download" aria-labelledby="download-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">08 / Download</p>
          <div className="section-head__body">
            <h2 className="h2" id="download-title">
              Download Tavryne Code for Windows, macOS and Linux.
            </h2>
            <p className="lede">
              Every build is the full Tavryne Code editor. The latest release is {release.tag}
              {published ? `, published ${published}` : ''}. Pick a platform or take the portable
              archive.
            </p>
          </div>
        </div>

        <div className="download-cta">
          <div className="download-cta__platform">
            <span className="download-cta__icon" aria-hidden="true">
              {platform === 'other' ? (
                <DownloadIcon size={22} />
              ) : (
                <PlatformIcon platform={platform} size={22} />
              )}
            </span>
            <div>
              <p className="download-cta__label">
                {platform === 'other' ? 'Choose a build' : 'Your OS'}
              </p>
              <h3>
                {platform === 'other' ? (
                  'Windows, macOS and Linux'
                ) : (
                  <>
                    {PLATFORM_META[platform].name}
                    <span className="download-cta__requirement">
                      {PLATFORM_META[platform].requirement}
                    </span>
                  </>
                )}
              </h3>
            </div>
          </div>

          <div className="download-cta__actions">
            <a
              className="btn btn--primary btn--lg"
              href={detected?.primary.url ?? release.htmlUrl}
              target="_blank"
              rel="noreferrer"
            >
              <DownloadIcon size={17} />
              <span>{downloadLabel}</span>
              {detected?.primary.size && (
                <span className="btn__meta" aria-hidden="true">
                  {detected.primary.size}
                </span>
              )}
            </a>
            {detected?.alternates.map((alternate) => (
              <a
                className="download-cta__alt"
                key={alternate.url}
                href={alternate.url}
                target="_blank"
                rel="noreferrer"
              >
                {alternate.label} · {alternate.size}
              </a>
            ))}
          </div>
        </div>

        <table className="dl-table">
          <caption className="sr-only">
            Tavryne Code {release.tag} downloads by platform, build and size
          </caption>
          <thead>
            <tr>
              <th scope="col">Build</th>
              <th scope="col">File</th>
              <th scope="col">Size</th>
              <th scope="col">
                <span className="sr-only">Download</span>
              </th>
            </tr>
          </thead>
          {PLATFORM_ORDER.map((id) => {
            const rows = BUILD_LABELS[id].flatMap(({ label, key }) => {
              const asset = release.assets[key]
              return asset ? [{ label, asset }] : []
            })
            if (rows.length === 0) return null
            const current = platform === id

            return (
              <tbody key={id} className={current ? 'is-current' : ''}>
                <tr className="dl-table__group">
                  <th colSpan={4} scope="rowgroup">
                    <span>
                      {PLATFORM_META[id].name} · {PLATFORM_META[id].requirement}
                    </span>
                    {current && <span className="dl-table__you">Your OS</span>}
                  </th>
                </tr>
                {rows.map(({ label, asset }) => (
                  <tr key={`${id}-${label}`}>
                    <td className="dl-table__build">{label}</td>
                    <td className="dl-table__file">{asset.name}</td>
                    <td className="dl-table__size">{formatBytes(asset.size)}</td>
                    <td className="dl-table__action">
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Download ${PLATFORM_META[id].name} ${label}`}
                      >
                        Download <ArrowUpRight size={13} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            )
          })}
        </table>

        <div className="download-note">
          <span className="download-note__mark" aria-hidden="true">
            !
          </span>
          <p>
            <strong>Unsigned builds.</strong> {warning}
            <a href={checksums} target="_blank" rel="noreferrer">
              SHA-256 checksum
            </a>{' '}
            before running.
          </p>
        </div>

        <div className="downloads__foot">
          <p>
            {release.tag} · {published || 'Latest release'} · MIT licensed
          </p>
          <div className="downloads__links">
            <a href={release.htmlUrl} target="_blank" rel="noreferrer">
              Release notes <ArrowUpRight size={12} />
            </a>
            <a href={LINKS.releases} target="_blank" rel="noreferrer">
              All releases <ArrowUpRight size={12} />
            </a>
            <a href={LINKS.docs} target="_blank" rel="noreferrer">
              Documentation <ArrowUpRight size={12} />
            </a>
            <a href={checksums} target="_blank" rel="noreferrer">
              Checksums <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
