import { useState } from "react"
import ReactQuill from "react-quill-new"
import "react-quill-new/dist/quill.snow.css"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"
import { sampleHtml } from "@/shared/sample"

const lib = libs[0]

// Close to Wavelength's EmailQuill toolbar, minus our custom image-resize plugins.
const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline"],
    [{ color: [] }, { align: [] }],
    [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
    ["link", "image"],
    ["clean"],
  ],
}

export default function QuillEditor() {
  const [html, setHtml] = useState(sampleHtml)
  return (
    <EditorPage
      lib={lib}
      html={html}
      note="Image resize isn't shown: Wavelength adds it with quill-blot-formatter. Centred text is exported as class=&quot;ql-align-center&quot;, which mail clients ignore."
    >
      <ReactQuill theme="snow" value={html} onChange={setHtml} modules={modules} />
    </EditorPage>
  )
}
