import type { ReactNode, SVGProps } from 'react'

type IconProps = {
  size?: number
  className?: string
  strokeWidth?: number
}

function Icon({
  size = 18,
  className,
  strokeWidth = 1.7,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  )
}

export function Logo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/tavryne.svg"
      alt=""
      width={size}
      height={size}
      className={className}
      draggable={false}
    />
  )
}

export function GitHubIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function ArrowUpRight({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Icon>
  )
}

export function ArrowRight({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Icon>
  )
}

export function DownloadIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </Icon>
  )
}

export function ChevronDown({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  )
}

export function PlayIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" stroke="none" />
    </Icon>
  )
}

export function StopIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none" />
    </Icon>
  )
}

export function SearchIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </Icon>
  )
}

export function FilesIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </Icon>
  )
}

export function GitIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M8.5 6H13a3 3 0 0 1 3 3v.5" />
    </Icon>
  )
}

export function SettingsIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.1.36.31.7.6 1 .3.28.7.42 1.1.4H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5.6Z" />
    </Icon>
  )
}

export function TerminalIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3" />
      <path d="M13 15h4" />
    </Icon>
  )
}

export function SplitIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M12 4v16" />
    </Icon>
  )
}

export function CheckIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="m4 12.5 5 5L20 6.5" />
    </Icon>
  )
}

export function MenuIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Icon>
  )
}

export function CloseIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </Icon>
  )
}

export function WindowsIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3 4.6 10.6 3.5v8.1H3V4.6Zm8.8-1.25L21 2v9.6h-9.2V3.35ZM3 12.9h7.6v8.1L3 19.9v-7Zm8.8 0H21V22l-9.2-1.3v-7.8Z" />
    </svg>
  )
}

export function AppleIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M16.37 1.43c0 1.14-.49 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.49-.12-1.11.45-2.27 1.08-3.03.72-.86 2.02-1.5 3.09-1.54ZM20.94 17.1c-.53 1.22-.79 1.76-1.47 2.84-.95 1.5-2.29 3.37-3.95 3.38-1.48.01-1.86-.96-3.87-.95-2.01.01-2.43.97-3.91.96-1.66-.01-2.93-1.7-3.88-3.2-2.66-4.2-2.94-9.13-1.3-11.75 1.16-1.86 3-2.95 4.72-2.95 1.76 0 2.86.96 4.32.96 1.41 0 2.27-.96 4.3-.96 1.54 0 3.17.84 4.33 2.29-3.8 2.08-3.18 7.5.71 9.38Z" />
    </svg>
  )
}

export function LinuxIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M12 3c-2.2 0-3.5 1.7-3.5 3.8 0 1.2.2 2.2-.5 3.4C7 11.7 5.5 13.6 5.5 16c0 2.4 2.6 4.5 6.5 4.5s6.5-2.1 6.5-4.5c0-2.4-1.5-4.3-2.5-5.8-.7-1.2-.5-2.2-.5-3.4C15.5 4.7 14.2 3 12 3Z" />
      <path d="M9.5 7.2c0 .5.2.8.5.8s.5-.3.5-.8" />
      <path d="M13.5 7.2c0 .5.2.8.5.8s.5-.3.5-.8" />
      <path d="M11 10.2c0 .6.4 1 1 1s1-.4 1-1" />
      <path d="M9 16.5c.8.7 1.8 1 3 1s2.2-.3 3-1" />
    </Icon>
  )
}

export function PlatformIcon({
  platform,
  size = 18,
  className,
}: IconProps & { platform: 'windows' | 'macos' | 'linux' }) {
  if (platform === 'windows') return <WindowsIcon size={size} className={className} />
  if (platform === 'macos') return <AppleIcon size={size} className={className} />
  return <LinuxIcon size={size} className={className} />
}

export function ExternalLinkIcon(props: SVGProps<SVGSVGElement> & { size?: number }) {
  const { size = 18, ...rest } = props
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
    </svg>
  )
}

export function SoundOnIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M4 9v6h3.2L12 19V5L7.2 9H4Z" fill="currentColor" stroke="none" />
      <path d="M16 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M19 7a7 7 0 0 1 0 10" />
    </Icon>
  )
}

export function SoundOffIcon({ size = 18, className }: IconProps) {
  return (
    <Icon size={size} className={className}>
      <path d="M4 9v6h3.2L12 19V5L7.2 9H4Z" fill="currentColor" stroke="none" />
      <path d="m16 9 5 5" />
      <path d="m21 9-5 5" />
    </Icon>
  )
}
