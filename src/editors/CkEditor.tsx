import { useState } from "react"
import { CKEditor } from "@ckeditor/ckeditor5-react"
import {
  Alignment,
  Base64UploadAdapter,
  Bold,
  ClassicEditor,
  Essentials,
  FontColor,
  FontSize,
  Heading,
  Image,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Italic,
  Link,
  List,
  Paragraph,
  PasteFromOffice,
  Underline,
} from "ckeditor5"
import "ckeditor5/ckeditor5.css"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"
import { sampleHtml } from "@/shared/sample"

const lib = libs[5]

const config = {
  licenseKey: "GPL",
  plugins: [
    Essentials, Paragraph, Heading, Bold, Italic, Underline, Link, List, Alignment, FontSize, FontColor,
    Image, ImageToolbar, ImageResize, ImageStyle, ImageUpload, Base64UploadAdapter, PasteFromOffice,
  ],
  toolbar: [
    "heading", "|", "bold", "italic", "underline", "fontSize", "fontColor", "|",
    "alignment", "bulletedList", "numberedList", "|", "link", "uploadImage", "|", "undo", "redo",
  ],
  image: { toolbar: ["imageStyle:alignLeft", "imageStyle:alignCenter", "imageStyle:alignRight", "|", "resizeImage"] },
  initialData: sampleHtml,
}

export default function CkEditor() {
  const [html, setHtml] = useState(sampleHtml)
  return (
    <EditorPage
      lib={lib}
      html={html}
      note="Running with the free GPL licence key. The email features (email-safe editing and inline-style export) are premium plugins that need a commercial key, so the output here is CKEditor's normal class-based HTML."
    >
      <CKEditor
        editor={ClassicEditor}
        config={config}
        onReady={(e) => setHtml(e.getData())}
        onChange={(_, e) => setHtml(e.getData())}
      />
    </EditorPage>
  )
}
