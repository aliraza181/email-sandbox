export type Lib = {
  path: string
  name: string
  pkg: string
  role: "baseline" | "pick" | "candidate"
  verdict: string
  pros: string[]
  cons: string[]
}

export const libs: Lib[] = [
  {
    path: "/quill",
    name: "Quill (today)",
    pkg: "react-quill-new 3.8",
    role: "baseline",
    verdict: "What Wavelength uses now, via a maintained fork",
    pros: ["Familiar to our users", "Small and fast", "Our custom image and indent formats exist already"],
    cons: [
      "General-purpose: output uses ql-* classes, not inline styles",
      "Our react-quill@2 breaks on React 19 (findDOMNode)",
      "Image resize needs third-party plugins",
    ],
  },
  {
    path: "/react-email",
    name: "React Email editor",
    pkg: "@react-email/editor 1.8",
    role: "pick",
    verdict: "Recommended: built for email, MIT, React 19",
    pros: [
      "Exports email-ready HTML with inline styles, plus plain text",
      "Built-in image upload hook (onUploadImage)",
      "Bubble menu and slash commands out of the box",
      "Built on TipTap, so extensions are easy to write",
    ],
    cons: ["Editor is new, API may still move", "Different look from today's toolbar editor"],
  },
  {
    path: "/unlayer",
    name: "Unlayer",
    pkg: "react-email-editor 2.1",
    role: "candidate",
    verdict: "Drag-and-drop template builder, hosted",
    pros: ["Polished drag-and-drop blocks", "Responsive table-based HTML", "Mobile preview built in"],
    cons: [
      "Loads from Unlayer's servers (needs internet, vendor lock-in)",
      "Paid plans from about $250 a month to remove limits",
      "Can't load our existing HTML drafts: it uses its own JSON design",
      "Designs templates rather than composing messages",
    ],
  },
  {
    path: "/maily",
    name: "Maily",
    pkg: "@maily-to/core 0.3",
    role: "candidate",
    verdict: "Right idea, too early",
    pros: ["Built for email on TipTap", "Variables, buttons and spacers as blocks", "Renders email HTML via @maily-to/render"],
    cons: ["Pre-1.0 and marked as under development", "Small community", "Needs a second package to export HTML"],
  },
  {
    path: "/tiptap",
    name: "TipTap",
    pkg: "@tiptap/react 3.x",
    role: "candidate",
    verdict: "Solid fallback, but we build the email layer",
    pros: ["Most widely used modern editor", "Fully headless: our own toolbar and look", "Huge extension ecosystem"],
    cons: ["Output is plain HTML with no inline styles", "Email-safe export is ours to build and maintain"],
  },
  {
    path: "/ckeditor",
    name: "CKEditor 5",
    pkg: "ckeditor5 49",
    role: "candidate",
    verdict: "Mature, but email mode is a paid add-on",
    pros: ["Very mature, best paste-from-Word handling", "Image resize and alignment built in", "Has an official email editing mode"],
    cons: [
      "GPL licence: a closed-source app needs a commercial licence",
      "Email inline-style export is a premium feature (not shown here)",
      "Large bundle",
    ],
  },
]
