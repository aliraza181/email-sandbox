import { useState } from "react"
import { Editor, type EditorProps } from "@maily-to/core"
import "@maily-to/core/style.css"
import { render } from "@maily-to/render"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"
import { sampleHtml } from "@/shared/sample"

const lib = libs[3]

export default function MailyEditor() {
  const [html, setHtml] = useState("")
  // Maily bundles its own TipTap version, so take the editor type from its props
  const sync: NonNullable<EditorProps["onUpdate"]> = (editor) => {
    render(editor.getJSON()).then(setHtml).catch(() => setHtml(""))
  }
  return (
    <EditorPage
      lib={lib}
      html={html}
      note="Type / for blocks, including variables, buttons and spacers. Output is rendered by @maily-to/render."
    >
      <Editor contentHtml={sampleHtml} onCreate={sync} onUpdate={sync} config={{ hasMenuBar: true }} />
    </EditorPage>
  )
}
