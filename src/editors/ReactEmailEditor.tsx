import { useState } from "react"
import { EmailEditor, type EmailEditorRef } from "@react-email/editor"
import "@react-email/editor/themes/default.css"
import "@react-email/editor/styles/bubble-menu.css"
import "@react-email/editor/styles/slash-command.css"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"
import { sampleHtml } from "@/shared/sample"
import { fileToDataUrl } from "@/shared/upload"
import { EmailToolbar } from "./EmailToolbar"

const lib = libs[1]

export default function ReactEmailEditor() {
  const [html, setHtml] = useState("")
  const [editor, setEditor] = useState<EmailEditorRef["editor"]>(null)
  const [fixedToolbar, setFixedToolbar] = useState(true)

  const sync = (ref: EmailEditorRef) => {
    ref.getEmailHTML().then(setHtml).catch(() => setHtml(""))
  }
  return (
    <EditorPage
      lib={lib}
      html={html}
      note="Controls: the fixed toolbar on top (added for this sandbox), the bubble menu when you select text, and the block menu when you type / on an empty line. Drop or paste an image to upload it."
    >
      <label className="toggle-row">
        <input type="checkbox" checked={fixedToolbar} onChange={(e) => setFixedToolbar(e.target.checked)} />
        Show fixed toolbar (Quill-style)
      </label>
      {fixedToolbar && editor && <EmailToolbar editor={editor} />}
      <EmailEditor
        content={sampleHtml}
        onReady={(ref) => {
          setEditor(ref.editor)
          sync(ref)
        }}
        onUpdate={sync}
        onUploadImage={async (file) => ({ url: await fileToDataUrl(file) })}
        placeholder="Write your email, or press / for blocks"
      />
    </EditorPage>
  )
}
