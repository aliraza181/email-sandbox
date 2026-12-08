import { useState, type ReactNode } from "react"
import type { Lib } from "./libs"
import { tryList } from "./sample"

type Signals = { bytes: number; inlineStyles: number; classes: number; tables: number; styleTag: boolean; mergeFields: number }

// Cheap, objective hints about how email-client-friendly the exported HTML is.
export const htmlSignals = (html: string): Signals => ({
  bytes: new Blob([html]).size,
  inlineStyles: (html.match(/\sstyle="/g) ?? []).length,
  classes: (html.match(/\sclass="/g) ?? []).length,
  tables: (html.match(/<table/g) ?? []).length,
  styleTag: /<style[\s>]/.test(html),
  mergeFields: (html.match(/\{\{\s*\w+\s*\}\}/g) ?? []).length,
})

const kb = (n: number) => (n < 1024 ? `${n} B` : `${(n / 1024).toFixed(1)} KB`)

type Props = { lib: Lib; html: string; children: ReactNode; note?: string; stacked?: boolean }

export const EditorPage = ({ lib, html, children, note, stacked = false }: Props) => {
  const [tab, setTab] = useState<"preview" | "source">("preview")
  const [copied, setCopied] = useState(false)
  const s = htmlSignals(html)

  const copy = async () => {
    await navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="page">
      <header className="libhead">
        <div>
          <h1>
            {lib.name} {lib.role === "pick" && <span className="tag pick">Pick</span>}
            {lib.role === "baseline" && <span className="tag base">Today</span>}
          </h1>
          <p className="muted">
            <code>{lib.pkg}</code> · {lib.verdict}
          </p>
        </div>
        <div className="proscons">
          <ul className="pros">{lib.pros.map((p) => <li key={p}>{p}</li>)}</ul>
          <ul className="cons">{lib.cons.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </header>

      {note && <p className="note">{note}</p>}

      <div className={stacked ? "split stacked" : "split"}>
        <section className="pane">
          <h2>Editor</h2>
          <div className="editor-box">{children}</div>
        </section>

        <section className="pane">
          <div className="pane-head">
            <h2>Output</h2>
            <div className="tabs" role="tablist">
              <button role="tab" aria-selected={tab === "preview"} onClick={() => setTab("preview")}>Email preview</button>
              <button role="tab" aria-selected={tab === "source"} onClick={() => setTab("source")}>HTML source</button>
              <button onClick={copy} disabled={!html}>{copied ? "Copied" : "Copy HTML"}</button>
            </div>
          </div>
          {tab === "preview" ? (
            <iframe className="preview" title="Email preview" sandbox="" srcDoc={html || "<p style='font-family:sans-serif;color:#888'>Waiting for the editor…</p>"} />
          ) : (
            <pre className="source">{html || "Waiting for the editor…"}</pre>
          )}
          <dl className="signals">
            <div><dt>Size</dt><dd>{kb(s.bytes)}</dd></div>
            <div><dt>Inline styles</dt><dd>{s.inlineStyles}</dd></div>
            <div><dt>CSS classes</dt><dd className={s.classes > 0 && s.inlineStyles === 0 ? "warn" : ""}>{s.classes}</dd></div>
            <div><dt>Tables</dt><dd>{s.tables}</dd></div>
            <div><dt>&lt;style&gt; block</dt><dd>{s.styleTag ? "yes" : "no"}</dd></div>
            <div><dt>Merge fields</dt><dd>{s.mergeFields}</dd></div>
          </dl>
          <p className="muted small">
            Gmail strips most classes and many &lt;style&gt; rules, so inline styles are what reliably survive. The preview
            shows the HTML as-is, without the editor's CSS, which is closer to what a mail client receives.
          </p>
        </section>
      </div>

      <section className="pane">
        <h2>Try this in every editor</h2>
        <ol className="trylist">{tryList.map((t) => <li key={t}>{t}</li>)}</ol>
      </section>
    </div>
  )
}
