import { links } from "../data";

export function Contact() {
  return (
    <section id="want" className="wrap" style={{ paddingBottom: 56 }}>
      <div className="want">
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <p className="eyebrow" style={{ fontSize: 15 }}>
            WANT LIST
          </p>
          <h2
            className="f-display"
            style={{ margin: "4px 0 0", fontWeight: 400, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.85 }}
          >
            LET'S BUILD SOMETHING
          </h2>
          <p style={{ margin: "8px 0 0", fontSize: 26 }}>
            Open to new opportunities — reach out any time.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <a href={`mailto:${links.email}`} className="btn btn-gold" style={{ textTransform: "none" }}>
            {links.email}
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-slate">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-slate">
            LinkedIn
          </a>
        </div>
      </div>
      <p className="footer-note">© {new Date().getFullYear()} ANTON MICHNA</p>
    </section>
  );
}
