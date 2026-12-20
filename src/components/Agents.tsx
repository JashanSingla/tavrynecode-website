const FEATURES = [
  {
    title: 'Agents in the same workspace',
    body: 'Open the agent panel with Ctrl+L, pick a provider, and give it a task without leaving the editor.',
  },
  {
    title: 'Review changes before they stick',
    body: 'See file-by-file diffs from agent turns and undo a turn when the result is not right.',
  },
  {
    title: 'Built for long sessions',
    body: 'Memory Optimizer cools idle agent processes on Windows, and Token Saver keeps replies and tool output lean.',
  },
  {
    title: 'Use the model you already have',
    body: 'Supports ACP providers including OpenCode, Claude, Codex, Gemini, and GitHub Copilot.',
  },
]

export function Agents() {
  return (
    <section className="section editing" id="agents" aria-labelledby="agents-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">02 / AI agents</p>
          <div className="section-head__body">
            <h2 className="h2" id="agents-title">
              A native editor, with an agent panel built in.
            </h2>
            <p className="lede">
              Tavryne Code brings AI coding agents into the same fast Rust workspace. Delegate work,
              inspect the result, and keep control of your files without switching to a heavier editor.
            </p>
          </div>
        </div>

        <div className="editing__grid">
          <ul className="feature-list">
            {FEATURES.map((feature, index) => (
              <li key={feature.title}>
                <span className="feature-list__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="editor-slot">
            <div className="agent-preview" aria-label="Agent panel preview">
              <div className="agent-preview__head">
                <span className="agent-preview__dot" />
                <span className="agent-preview__title">Agent</span>
                <span className="agent-preview__pill">OpenCode</span>
                <span className="agent-preview__spacer" />
                <span className="agent-preview__meta">Ctrl+L</span>
              </div>
              <div className="agent-preview__body">
                <div className="agent-msg agent-msg--user">
                  Add a disk usage view and show the largest folders first.
                </div>
                <div className="agent-msg agent-msg--tool">
                  <span className="agent-msg__tool-name">edit</span>
                  <span>src/workbench.rs</span>
                  <span className="agent-msg__ok">updated</span>
                </div>
                <div className="agent-msg agent-msg--tool">
                  <span className="agent-msg__tool-name">edit</span>
                  <span>src/wiztree.rs</span>
                  <span className="agent-msg__ok">updated</span>
                </div>
                <div className="agent-msg agent-msg--agent">
                  Added the disk view and sorted folders by size. You can review the diff before
                  keeping it.
                </div>
                <div className="agent-preview__diff">
                  <div className="agent-preview__diff-head">
                    <span>2 files changed</span>
                    <span className="agent-preview__diff-actions">Diff · Undo</span>
                  </div>
                  <div className="agent-preview__diff-row">
                    <span className="agent-preview__plus">+</span>
                    <span>WizTree disk map panel</span>
                  </div>
                  <div className="agent-preview__diff-row">
                    <span className="agent-preview__plus">+</span>
                    <span>@wiztree context for agents</span>
                  </div>
                </div>
              </div>
              <div className="agent-preview__input">
                <span>Ask an agent to change code...</span>
                <span className="agent-preview__send">Send</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
