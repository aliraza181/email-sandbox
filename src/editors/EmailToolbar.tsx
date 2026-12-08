import { useEffect, useReducer, useRef } from "react"
import type { EmailEditorRef } from "@react-email/editor"
import { fileToDataUrl } from "@/shared/upload"

type Editor = NonNullable<EmailEditorRef["editor"]>
// React Email registers setAlignment/setButton at runtime. Its global typings clash with TipTap's
// TextAlign typings used on the TipTap tab, so declare just these two commands locally.
type EmailChain = ReturnType<Editor["chain"]> & {
  setButton: () => EmailChain
}

// A fixed, Quill-style toolbar driving the same commands the built-in bubble and slash menus use.
export const EmailToolbar = ({ editor }: { editor: Editor }) => {
  const [, rerender] = useReducer((n: number) => n + 1, 0)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    editor.on("transaction", rerender)
    return () => {
      editor.off("transaction", rerender)
    }
  }, [editor])

  const chain = () => editor.chain().focus() as EmailChain
  const on = (name: string, attrs?: Record<string, unknown>) => editor.isActive(name, attrs)
  // Same as the built-in bubble menu: set alignment on the block that holds the cursor
  const parent = editor.state.selection.$from.parent
  const align = (alignment: "left" | "center" | "right") => chain().updateAttributes(parent.type.name, { alignment }).run()
  const aligned = (a: string) => (parent.attrs.alignment ?? "left") === a
  const block = on("heading", { level: 1 }) ? "h1" : on("heading", { level: 2 }) ? "h2" : on("heading", { level: 3 }) ? "h3" : "p"

  const btn = (label: string, active: boolean, run: () => void, title = label) => (
    <button type="button" title={title} aria-pressed={active} onMouseDown={(e) => e.preventDefault()} onClick={run}>
      {label}
    </button>
  )

  return (
    <div className="tt-toolbar">
      <select
        aria-label="Text style"
        value={block}
        onChange={(e) => {
          const v = e.target.value
          if (v === "p") chain().clearNodes().toggleNode("paragraph", "paragraph").run()
          else chain().clearNodes().toggleHeading({ level: v === "h1" ? 1 : v === "h2" ? 2 : 3 }).run()
        }}
      >
        <option value="p">Paragraph</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
      </select>
      {btn("B", on("bold"), () => chain().toggleMark("bold").run(), "Bold")}
      {btn("I", on("italic"), () => chain().toggleMark("italic").run(), "Italic")}
      {btn("U", on("underline"), () => chain().toggleMark("underline").run(), "Underline")}
      {btn("S", on("strike"), () => chain().toggleMark("strike").run(), "Strikethrough")}
      {btn("• List", on("bulletList"), () => chain().clearNodes().toggleBulletList().run())}
      {btn("1. List", on("orderedList"), () => chain().clearNodes().toggleOrderedList().run())}
      {btn("Left", aligned("left"), () => align("left"), "Align left")}
      {btn("Centre", aligned("center"), () => align("center"), "Align centre")}
      {btn("Right", aligned("right"), () => align("right"), "Align right")}
      {btn("Link", on("link"), () => {
        if (on("link")) return chain().unsetLink().run()
        const href = window.prompt("Link URL")
        if (href) chain().setLink({ href }).run()
      })}
      {btn("Image", false, () => fileRef.current?.click(), "Insert image")}
      {btn("Button", on("button"), () => chain().setButton().run(), "Insert email button")}
      {btn("Divider", false, () => chain().setHorizontalRule().run())}
      {btn("Undo", false, () => chain().undo().run())}
      {btn("Redo", false, () => chain().redo().run())}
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
