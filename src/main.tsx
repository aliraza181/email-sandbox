import { lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom"
import Overview from "./Overview"
import { libs } from "./shared/libs"
import "./styles.css"

// Each editor is its own lazy chunk, so `vite build` reports a separate bundle size per editor
const pages: Record<string, ReturnType<typeof lazy>> = {
  "/quill": lazy(() => import("@/editors/QuillEditor")),
  "/react-email": lazy(() => import("@/editors/ReactEmailEditor")),
  "/unlayer": lazy(() => import("@/editors/UnlayerEditor")),
  "/maily": lazy(() => import("@/editors/MailyEditor")),
  "/tiptap": lazy(() => import("@/editors/TiptapEditor")),
  "/ckeditor": lazy(() => import("@/editors/CkEditor")),
}

const App = () => (
  <BrowserRouter>
    <nav className="nav">
      <NavLink to="/" end>Overview</NavLink>
      {libs.map((l) => (
        <NavLink key={l.path} to={l.path}>
          {l.name}
          {l.role === "pick" && <span className="navpick">pick</span>}
        </NavLink>
      ))}
    </nav>
    <Suspense fallback={<div className="page muted">Loading editor…</div>}>
      <Routes>
        <Route path="/" element={<Overview />} />
        {Object.entries(pages).map(([path, Page]) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Routes>
    </Suspense>
  </BrowserRouter>
)

const root = document.getElementById("root")
if (root) createRoot(root).render(<App />)
