import { useRef, useState } from "react"
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Image from "@tiptap/extension-image"
import TextAlign from "@tiptap/extension-text-align"
import { EditorPage } from "@/shared/EditorPage"
import { libs } from "@/shared/libs"
import { sampleHtml } from "@/shared/sample"
import { fileToDataUrl } from "@/shared/upload"

const lib = libs[4]

const Toolbar = ({ editor }: { editor: Editor }) => {
  const fileRef = useRef<HTMLInputElement>(null)
  const st = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      b: e.isActive("bold"),
      i: e.isActive("italic"),
      h1: e.isActive("heading", { level: 1 }),
      h2: e.isActive("heading", { level: 2 }),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      link: e.isActive("link"),
    }),
  })
  const chain = () => editor.chain().focus()
  const btn = (label: string, on: boolean, run: () => void) => (
    <button type="button" aria-pressed={on} onClick={run}>{label}</button>
  )
  return (
    <div className="tt-toolbar">
      {btn("H1", st.h1, () => chain().toggleHeading({ level: 1 }).run())}
      {btn("H2", st.h2, () => chain().toggleHeading({ level: 2 }).run())}
      {btn("Bold", st.b, () => chain().toggleBold().run())}
      {btn("Italic", st.i, () => chain().toggleItalic().run())}
      {btn("• List", st.ul, () => chain().toggleBulletList().run())}
      {btn("1. List", st.ol, () => chain().toggleOrderedList().run())}
      {btn("Left", false, () => chain().setTextAlign("left").run())}
      {btn("Centre", false, () => chain().setTextAlign("center").run())}
      {btn("Link", st.link, () => {
        const url = window.prompt("Link URL")
        if (url) chain().setLink({ href: url }).run()
      })}
      {btn("Image", false, () => fileRef.current?.click())}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0]
          if (f) chain().setImage({ src: await fileToDataUrl(f) }).run()
          e.target.value = ""
        }}
      />
    </div>
  )
}

export default function TiptapEditor() {
  const [html, setHtml] = useState(sampleHtml)
  const editor = useEditor({
    extensions: [StarterKit, Image.configure({ allowBase64: true }), TextAlign.configure({ types: ["heading", "paragraph"] })],
    content: sampleHtml,
    onUpdate: ({ editor: e }) => setHtml(e.getHTML()),
    onCreate: ({ editor: e }) => setHtml(e.getHTML()),
  })
  return (
    <EditorPage
      lib={lib}
      html={html}
      note="Headless: this toolbar was written for the sandbox. Image resize would be a custom extension. Notice the output has almost no inline styles."
    >
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} className="tt-content" />
    </EditorPage>
  )
}
