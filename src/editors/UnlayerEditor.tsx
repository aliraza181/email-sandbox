import { useState } from "react"
import EmailEditor from "react-email-editor"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"

const lib = libs[2]

export default function UnlayerEditor() {
  const [html, setHtml] = useState("")
  return (
    <EditorPage
      lib={lib}
      html={html}
      stacked
      note="Unlayer loads from editor.unlayer.com, so this tab needs internet. It can't open our sample HTML: it only loads its own JSON designs, so it starts blank. Drag blocks in from the right."
    >
      <EmailEditor
        minHeight={640}
        onReady={(unlayer) => {
          const exportNow = () => unlayer.exportHtml((data) => setHtml(data.html))
          unlayer.addEventListener("design:updated", exportNow)
          exportNow()
        }}
      />
    </EditorPage>
  )
}
