export default function WorkflowPreview() {
  return (
    <div className="workflow-wrap" aria-label="An AI environment connected to FlutterFlow">
      <div className="workflow-shell">
        <div className="workflow-topbar">
          <div className="window-dots" aria-hidden="true"><span /><span /><span /></div>
          <span className="workflow-file">ai-setup.flow</span>
          <span className="preview-label"><span aria-hidden="true" /> Setup preview</span>
        </div>

        <div className="workflow-canvas" aria-hidden="true">
          <svg className="workflow-connections" viewBox="0 0 600 490" preserveAspectRatio="none">
            <path className="connection-line" d="M150 126 C170 176 218 182 254 210" />
            <path className="connection-line" d="M450 126 C435 174 390 184 354 210" />
            <path className="connection-line" d="M342 300 C370 340 414 352 448 384" />
            <path className="connection-line" d="M258 302 C226 338 184 356 150 386" />
            <circle cx="254" cy="210" r="5" className="connection-dot" />
            <circle cx="354" cy="210" r="5" className="connection-dot" />
            <circle cx="448" cy="384" r="5" className="connection-dot" />
            <circle cx="150" cy="386" r="5" className="connection-dot" />
          </svg>

          <div className="flow-node node-idea">
            <div className="node-icon node-icon-light">
              <svg viewBox="0 0 24 24"><path d="M5 5h14v10H9l-4 4V5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8 9h8M8 12h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
            <div><span className="node-kicker">Your idea</span><strong>Build an AI feature</strong></div>
          </div>

          <div className="flow-node node-models">
            <div className="node-heading"><span className="node-kicker">Model library</span><span className="tiny-status">Ready</span></div>
            <div className="model-stack"><span>AI</span><span>API</span><span>+</span></div>
            <strong>Your models, connected</strong>
          </div>

          <div className="flow-node node-ai">
            <div className="ai-node-top">
              <div className="node-icon node-icon-blue">
                <svg viewBox="0 0 24 24"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" fill="currentColor" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" fill="currentColor" /></svg>
              </div>
              <span className="connected-badge"><span /> Connected</span>
            </div>
            <span className="node-kicker">The middle bit, handled</span>
            <strong>AI environment</strong>
            <div className="node-progress"><span /></div>
          </div>

          <div className="flow-node node-handover">
            <div className="node-icon node-icon-light small-icon">
              <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div><span className="node-kicker">Handover</span><strong>Setup checked</strong></div>
          </div>

          <div className="flow-node node-flutter">
            <div className="flutter-node-top">
              <svg className="flutter-icon" viewBox="0 0 28 28"><path d="m14 2 10 10-5 5-10-10L14 2Z" fill="currentColor" opacity=".5" /><path d="m9 7 10 10-5 5L4 12 9 7Z" fill="currentColor" /><path d="m9 17 5 5-3 3-5-5 3-3Z" fill="currentColor" opacity=".75" /></svg>
              <span className="ready-check">✓</span>
            </div>
            <span className="node-kicker">Destination</span>
            <strong>FlutterFlow</strong>
            <span className="node-caption">Ready to build</span>
          </div>
        </div>
      </div>
      <p className="workflow-note"><span aria-hidden="true">✳</span> Less configuring. More creating.</p>
    </div>
  );
}
