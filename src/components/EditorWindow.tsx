import type { CSSProperties, ReactNode } from 'react'
import type { EditorTheme } from '../data'
import {
  ChevronDown,
  FilesIcon,
  GitIcon,
  PlayIcon,
  SearchIcon,
  SettingsIcon,
  TerminalIcon,
} from './Icons'

type EditorVars = CSSProperties & Record<`--ed-${string}`, string>

type EditorWindowProps = {
  theme: EditorTheme
  variant?: 'hero' | 'feature' | 'preview'
  showSidebar?: boolean
  showTerminal?: boolean
  showFind?: boolean
  showMinimap?: boolean
  showCrumbs?: boolean
  className?: string
}

function K({ children }: { children: ReactNode }) {
  return <span className="tok-key">{children}</span>
}

function T({ children }: { children: ReactNode }) {
  return <span className="tok-type">{children}</span>
}

function S({ children }: { children: ReactNode }) {
  return <span className="tok-string">{children}</span>
}

function N({ children }: { children: ReactNode }) {
  return <span className="tok-number">{children}</span>
}

function F({ children }: { children: ReactNode }) {
  return <span className="tok-fn">{children}</span>
}

function D({ children }: { children: ReactNode }) {
  return <span className="tok-dim">{children}</span>
}

const CODE_LINES: ReactNode[] = [
  <>
    <K>use</K> <T>tavryne_buffer</T>
    <D>::</D>
    <T>Buffer</T>
    <D>;</D>
  </>,
  <>
    <K>use</K> <T>tavryne_syntax</T>
    <D>::</D>
    <T>Language</T>
    <D>;</D>
  </>,
  <>&nbsp;</>,
  <>
    <K>fn</K> <F>main</F>
    <D>()</D> <D>-&gt;</D> <T>Result</T>
    <D>&lt;(), </D>
    <T>Error</T>
    <D>&gt; {'{'}</D>
  </>,
  <>
    {'    '}
    <K>let</K> <K>mut</K> <span className="tok-cursor">buf</span> <D>=</D> <T>Buffer</T>
    <D>::</D>
    <F>open</F>
    <D>(</D>
    <S>"main.rs"</S>
    <D>)?;</D>
  </>,
  <>
    {'    '}
    <K>let</K> <span className="tok-cursor">lang</span> <D>=</D> <T>Language</T>
    <D>::</D>
    <F>from_path</F>
    <D>(</D>
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>path</F>
    <D>());</D>
  </>,
  <>
    {'    '}
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>edit</F>
    <D>(</D>
    <T>Edit</T>
    <D>::</D>
    <F>insert</F>
    <D>(</D>
    <N>12</N>
    <D>, </D>
    <S>"// native"</S>
    <D>));</D>
  </>,
  <>
    {'    '}
    <F>println!</F>
    <D>(</D>
    <S>"{}"</S>
    <D>, </D>
    <span className="tok-cursor">lang</span>
    <D>.</D>
    <F>highlight</F>
    <D>(&amp;</D>
    <span className="tok-cursor">buf</span>
    <D>));</D>
  </>,
  <>
    {'    '}
    <T>Ok</T>
    <D>(())</D>
  </>,
  <D>{'}'}</D>,
  <>&nbsp;</>,
  <>
    <K>fn</K> <F>open</F>
    <D>(</D>
    <span className="tok-cursor">path</span>
    <D>: &amp;</D>
    <T>Path</T>
    <D>) -&gt; </D>
    <T>Result</T>
    <D>&lt;</D>
    <T>Buffer</T>
    <D>, </D>
    <T>Error</T>
    <D>&gt; {'{'}</D>
  </>,
  <>
    {'    '}
    <K>let</K> <span className="tok-cursor">text</span> <D>=</D> <T>fs</T>
    <D>::</D>
    <F>read_to_string</F>
    <D>(</D>
    <span className="tok-cursor">path</span>
    <D>)?;</D>
  </>,
  <>
    {'    '}
    <K>let</K> <K>mut</K> <span className="tok-cursor">buf</span> <D>=</D> <T>Buffer</T>
    <D>::</D>
    <F>from</F>
    <D>(</D>
    <span className="tok-cursor">text</span>
    <D>);</D>
  </>,
  <>
    {'    '}
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>set_language</F>
    <D>(</D>
    <T>Language</T>
    <D>::</D>
    <F>from_path</F>
    <D>(</D>
    <span className="tok-cursor">path</span>
    <D>));</D>
  </>,
  <>
    {'    '}
    <T>Ok</T>
    <D>(</D>
    <span className="tok-cursor">buf</span>
    <D>)</D>
  </>,
  <D>{'}'}</D>,
  <>&nbsp;</>,
  <>
    <K>fn</K> <F>highlight</F>
    <D>(</D>
    <span className="tok-cursor">buf</span>
    <D>: &amp;</D>
    <T>Buffer</T>
    <D>, </D>
    <span className="tok-cursor">theme</span>
    <D>: &amp;</D>
    <T>Theme</T>
    <D>) -&gt; </D>
    <T>String</T>
    <D> {'{'}</D>
  </>,
  <>
    {'    '}
    <K>let</K> <span className="tok-cursor">lang</span> <D>=</D>{' '}
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>language</F>
    <D>();</D>
  </>,
  <>
    {'    '}
    <span className="tok-cursor">lang</span>
    <D>.</D>
    <F>highlight</F>
    <D>(</D>
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>text</F>
    <D>(), </D>
    <span className="tok-cursor">theme</span>
    <D>)</D>
  </>,
  <D>{'}'}</D>,
  <>&nbsp;</>,
  <D>{'#[cfg(test)]'}</D>,
  <>
    <K>mod</K> <T>tests</T> <D>{'{'}</D>
  </>,
  <>
    {'    '}
    <K>use</K> <T>super</T>
    <D>::*;</D>
  </>,
  <>&nbsp;</>,
  <D>{'    #[test]'}</D>,
  <>
    {'    '}
    <K>fn</K> <F>opens_a_file</F>
    <D>() {'{'}</D>
  </>,
  <>
    {'        '}
    <K>let</K> <span className="tok-cursor">buf</span> <D>=</D> <F>open</F>
    <D>(</D>
    <T>Path</T>
    <D>::</D>
    <F>new</F>
    <D>(</D>
    <S>"main.rs"</S>
    <D>).</D>
    <F>unwrap</F>
    <D>();</D>
  </>,
  <>
    {'        '}
    <F>assert!</F>
    <D>(!</D>
    <span className="tok-cursor">buf</span>
    <D>.</D>
    <F>is_empty</F>
    <D>());</D>
  </>,
  <D>{'    }'}</D>,
  <D>{'}'}</D>,
]

const TERMINAL_LINES = [
  { prompt: true, text: 'cargo run --release' },
  { text: '   Compiling tavryne v1.1.1' },
  { text: '    Finished release [optimized]' },
  { text: '     Running target/release/tavryne' },
]

const TREE = [
  { depth: 0, kind: 'root', name: 'TAVRYNE' },
  { depth: 1, kind: 'folder', name: 'crates', open: true },
  { depth: 2, kind: 'folder', name: 'app' },
  { depth: 2, kind: 'folder', name: 'buffer' },
  { depth: 2, kind: 'folder', name: 'editor' },
  { depth: 2, kind: 'folder', name: 'syntax' },
  { depth: 2, kind: 'folder', name: 'terminal' },
  { depth: 2, kind: 'folder', name: 'theme' },
  { depth: 2, kind: 'folder', name: 'ui' },
  { depth: 1, kind: 'folder', name: 'assets' },
  { depth: 1, kind: 'file', name: 'main.rs', status: 'M' },
  { depth: 1, kind: 'file', name: 'Cargo.toml' },
]

function Rail() {
  return (
    <div className="editor__rail" aria-hidden="true">
      <span className="editor__rail-item editor__rail-item--active">
        <FilesIcon size={16} />
      </span>
      <span className="editor__rail-item">
        <SearchIcon size={16} />
      </span>
      <span className="editor__rail-item">
        <GitIcon size={16} />
      </span>
      <span className="editor__rail-item">
        <PlayIcon size={16} />
      </span>
      <span className="editor__rail-spacer" />
      <span className="editor__rail-item">
        <SettingsIcon size={16} />
      </span>
    </div>
  )
}

function Explorer() {
  return (
    <div className="editor__explorer" aria-hidden="true">
      <div className="editor__explorer-head">
        <span>Explorer</span>
        <span className="editor__ellipsis">···</span>
      </div>
      <div className="editor__tree">
        {TREE.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className={`editor__tree-row editor__tree-row--${item.kind}`}
            style={{ paddingLeft: `${10 + item.depth * 12}px` }}
          >
            {item.kind === 'folder' && (
              <ChevronDown
                size={11}
                className={`editor__tree-chevron ${item.open ? 'is-open' : ''}`}
              />
            )}
            {item.kind === 'root' && <ChevronDown size={11} className="editor__tree-chevron is-open" />}
            {item.kind === 'file' && <span className="editor__tree-file" />}
            <span className="editor__tree-name">{item.name}</span>
            {item.status && (
              <span className={`editor__tree-status editor__tree-status--${item.status}`}>
                {item.status}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function Tabs() {
  return (
    <div className="editor__tabs" aria-hidden="true">
      <span className="editor__tab editor__tab--active">
        <span className="editor__tab-dot" />
        main.rs
        <span className="editor__tab-close">×</span>
      </span>
      <span className="editor__tab">buffer.rs</span>
      <span className="editor__tab">theme.rs</span>
      <span className="editor__tab-add">+</span>
    </div>
  )
}

function Crumbs() {
  return (
    <div className="editor__crumbs" aria-hidden="true">
      <span className="editor__crumb-path">
        crates <span>/</span> tavryne <span>/</span> src <span>/</span>{' '}
        <strong>main.rs</strong>
      </span>
      <span className="editor__run">
        <PlayIcon size={11} />
        Run
      </span>
    </div>
  )
}

function Minimap() {
  return (
    <div className="editor__minimap" aria-hidden="true">
      {Array.from({ length: 26 }, (_, index) => {
        const width = 28 + ((index * 37) % 62)
        const tone = index % 7 === 0 ? 'key' : index % 5 === 0 ? 'str' : index % 3 === 0 ? 'dim' : ''
        return (
          <span
            key={index}
            className={`editor__minimap-line ${tone ? `editor__minimap-line--${tone}` : ''}`}
            style={{ width: `${width}%`, marginLeft: `${(index * 13) % 18}%` }}
          />
        )
      })}
    </div>
  )
}

function FindBar() {
  return (
    <div className="editor__find" aria-hidden="true">
      <span className="editor__find-input">
        <SearchIcon size={12} />
        buf
      </span>
      <span className="editor__find-count">2 of 4</span>
      <span className="editor__find-toggles">
        <span className="is-on">Aa</span>
        <span>.*</span>
        <span>ab</span>
      </span>
    </div>
  )
}

function TerminalPanel() {
  return (
    <div className="editor__terminal" aria-hidden="true">
      <div className="editor__terminal-head">
        <span className="editor__terminal-tab is-active">
          <TerminalIcon size={11} />
          terminal
        </span>
        <span className="editor__terminal-tab">problems</span>
        <span className="editor__terminal-tab">output</span>
        <span className="editor__terminal-actions">⌃J</span>
      </div>
      <div className="editor__terminal-body">
        {TERMINAL_LINES.map((line, index) => (
          <div className="editor__terminal-line" key={index}>
            {line.prompt && <span className="editor__terminal-prompt">$ </span>}
            {line.text}
          </div>
        ))}
        <div className="editor__terminal-line">
          <span className="editor__terminal-prompt">$ </span>
          <span className="editor__caret" />
        </div>
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="editor__statusbar" aria-hidden="true">
      <span className="editor__status-left">
        <span className="editor__status-item editor__status-item--dirty">main*</span>
        <span className="editor__status-item">
          <GitIcon size={11} /> main
        </span>
        <span className="editor__status-item editor__status-item--ok">0 problems</span>
      </span>
      <span className="editor__status-right">
        <span className="editor__status-item">2 cursors</span>
        <span className="editor__status-item">Ln 7, Col 31</span>
        <span className="editor__status-item">UTF-8</span>
        <span className="editor__status-item">Rust</span>
      </span>
    </div>
  )
}

export function EditorWindow({
  theme,
  variant = 'hero',
  showSidebar = true,
  showTerminal = false,
  showFind = false,
  showMinimap = true,
  showCrumbs = true,
  className = '',
}: EditorWindowProps) {
  const c = theme.colors
  const style: EditorVars = {
    '--ed-bg': c.bg,
    '--ed-panel': c.panel,
    '--ed-panel2': c.panel2,
    '--ed-line': c.line,
    '--ed-text': c.text,
    '--ed-muted': c.muted,
    '--ed-keyword': c.keyword,
    '--ed-string': c.string,
    '--ed-type': c.type,
    '--ed-number': c.number,
    '--ed-comment': c.comment,
    '--ed-accent': c.accent,
    '--ed-selection': c.selection,
    '--ed-cursor': c.cursor,
    '--ed-tab': c.tab,
    '--ed-status': c.status,
    '--ed-green': c.green,
    '--ed-red': c.red,
  }

  return (
    <div
      className={`editor editor--${variant} ${className}`}
      style={style}
      role="img"
      aria-label={`Tavryne Code editor preview, ${theme.name} theme`}
    >
      <div className="editor__titlebar" aria-hidden="true">
        <span className="editor__lights">
          <i />
          <i />
          <i />
        </span>
        <span className="editor__title">main.rs — Tavryne Code</span>
        <span className="editor__titlebar-right">
          <span className="editor__badge">native</span>
        </span>
      </div>
      <div className="editor__body" aria-hidden="true">
        {showSidebar && <Rail />}
        {showSidebar && <Explorer />}
        <div className="editor__main">
          <Tabs />
          {showCrumbs && <Crumbs />}
          <div className="editor__code-wrap">
            <div className="editor__code">
              <div className="editor__gutter">
                {CODE_LINES.map((_, index) => (
                  <span key={index}>{index + 1}</span>
                ))}
              </div>
              <div className="editor__code-lines">
                {CODE_LINES.map((line, index) => (
                  <div className="editor__code-line" key={index}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
            {showMinimap && <Minimap />}
            {showFind && <FindBar />}
          </div>
          {showTerminal && <TerminalPanel />}
        </div>
      </div>
      <StatusBar />
    </div>
  )
}
