import type { Project } from "../data";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Front of a project card: number, screenshot, name and the Play button. */
export function ProjectFront({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <div className="card-top">
        <span style={{ color: "var(--gold)" }}>PRO SERIES</span>
        <span style={{ color: "#fff" }}>#{pad(index + 1)}</span>
      </div>
      <div className="card-shot">
        {project.image && <img src={project.image} alt={`Screenshot of ${project.name}`} />}
      </div>
      <div className="card-name card-name-project">
        {project.name.toUpperCase()}
      </div>
      <p className="card-kicker">{project.kicker}</p>
      <a href={project.href} className="btn btn-brick" style={{ minHeight: 42, fontSize: 15 }}>
        ▶ Play
      </a>
    </>
  );
}

/** Back of a project card: description, stats, stack and the code link. */
export function ProjectBack({ project }: { project: Project }) {
  return (
    <>
      <p
        className="f-display"
        style={{ margin: 0, fontSize: 40, lineHeight: 1, color: "var(--slate)" }}
      >
        {project.name.toUpperCase()}
      </p>
      <p style={{ margin: 0, fontSize: 24, lineHeight: 1.1 }}>{project.description}</p>
      <div className="stat-box">
        <div className="stat-head">
          {project.stats.map(([label]) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div style={{ fontSize: 24 }}>
          {project.stats.map(([label, value]) => (
            <span key={label}>{value}</span>
          ))}
        </div>
      </div>
      <p className="f-label" style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>
        {project.tech.join(" · ").toUpperCase()}
      </p>
      {project.code && (
        <a href={project.code} className="btn" style={{ marginTop: "auto" }}>
          Code
        </a>
      )}
    </>
  );
}
