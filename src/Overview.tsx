import { Link } from "react-router-dom"
import { libs } from "@/shared/libs"

type Mark = "g" | "p" | "x"
const rows: [string, Mark[], string[]][] = [
  ["Built for email", ["x", "g", "g", "g", "x", "p"], ["No", "Yes", "Yes", "Yes", "No", "Paid add-on"]],
  ["React 19", ["g", "g", "p", "g", "g", "g"], ["Fork only", "Yes", "React ≥16.8", "Yes", "Yes", "Yes"]],
  ["Licence / cost", ["g", "g", "x", "g", "p", "x"], ["Free, BSD", "Free, MIT", "From ~$250/mo", "Free, MIT", "Free core", "GPL or paid"]],
  ["Opens our saved HTML drafts", ["g", "g", "x", "g", "g", "g"], ["Yes", "Yes", "No, JSON only", "Yes", "Yes", "Yes"]],
  ["Email-safe output (inline styles)", ["x", "g", "g", "g", "x", "p"], ["Classes", "Yes", "Yes, tables", "Yes", "No", "Premium only"]],
  ["Image upload hook", ["p", "g", "g", "p", "p", "g"], ["Custom code", "Built in", "Built in", "Custom code", "Custom code", "Built in"]],
  ["Self-hosted", ["g", "g", "x", "g", "g", "g"], ["Yes", "Yes", "CDN", "Yes", "Yes", "Yes"]],
  ["Maturity", ["g", "p", "g", "x", "g", "g"], ["Mature", "New editor", "Established", "Pre-1.0", "Mature", "Mature"]],
]

export default function Overview() {
  return (
    <div className="page">
      <header className="hero">
        <h1>Which editor should replace Quill in Wavelength?</h1>
        <p className="lede">
          Every tab runs a real editor with the same Wavelength-style email loaded. Edit it, then compare the exported
          HTML and the email preview on the right. The React Email editor is the current recommendation.
        </p>
      </header>
      <div className="pane scroll">
        <table className="matrix">
          <thead>
            <tr>
              <th />
              {libs.map((l) => (
                <th key={l.path} className={l.role === "pick" ? "pickcol" : ""}>
                  <Link to={l.path}>{l.name}</Link>
                  <small>{l.pkg}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, marks, text]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {marks.map((m, i) => (
                  <td key={libs[i].path} className={libs[i].role === "pick" ? "pickcol" : ""}>
                    <span className={`dot ${m}`} />
                    {text[i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">
        Versions are what npm installed on 4 Dec 2026. Pricing and licence notes come from vendor pages and should be
        confirmed before a decision.
      </p>
    </div>
  )
}
