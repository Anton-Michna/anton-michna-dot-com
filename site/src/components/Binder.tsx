import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { emptySleeves, projects, type Project } from "../data";
import { FlipCard } from "./FlipCard";
import { ProjectBack, ProjectFront } from "./ProjectCard";

export function Binder() {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    const i = open;
    setOpen(null);
    // Hand focus back to the Inspect button the card came from.
    if (i !== null) requestAnimationFrame(() => triggers.current[i]?.focus());
  };

  return (
    <section id="binder" className="wrap" style={{ paddingTop: 16, paddingBottom: 64 }}>
      <h2 className="section-title">THE BINDER</h2>
      <p className="lede" style={{ marginTop: 8, maxWidth: "none" }}>
        Page 1. One sleeve per project. Pull a card out to inspect it.
      </p>

      <div className="binder">
        <div className="binder-rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="binder-grid">
          {projects.map((project, i) => (
            <div className="sleeve" key={project.name}>
              <div className="scuff" />
              {open === i ? (
                <div className="sleeve-card sleeve-empty" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <p className="f-display" style={{ fontSize: 34 }}>CARD OUT</p>
                </div>
              ) : (
                <motion.div layoutId={`card-${i}`} className="sleeve-card">
                  <div className="card-static card-front" style={{ height: "100%" }}>
                    <ProjectFront project={project} index={i} />
                  </div>
                </motion.div>
              )}
              <button
                type="button"
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                className="btn btn-gold btn-sm"
                onClick={() => setOpen(i)}
              >
                Inspect card
              </button>
            </div>
          ))}
          {Array.from({ length: emptySleeves }, (_, i) => (
            <div className="sleeve sleeve-empty" key={`empty-${i}`}>
              <div className="scuff" />
              <p className="f-display" style={{ fontSize: 40 }}>
                EMPTY
              </p>
              <p style={{ fontSize: 22 }}>next project</p>
            </div>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open !== null && (
            <Inspect key={open} project={projects[open]} index={open} onClose={close} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}

function Inspect({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const flipBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    flipBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="inspect-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspecting ${project.name} card`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <p className="f-label" style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "var(--gold)" }}>
        OUT OF THE SLEEVE · CARD #{String(index + 1).padStart(2, "0")}
      </p>
      <motion.div layoutId={`card-${index}`} className="inspect-card">
        <FlipCard
          flipped={flipped}
          frontClassName="card-front"
          front={<ProjectFront project={project} index={index} />}
          back={<ProjectBack project={project} />}
        />
      </motion.div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
        <button
          ref={flipBtn}
          type="button"
          className="btn btn-gold"
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
        >
          Flip card
        </button>
        <button type="button" className="btn" onClick={onClose}>
          Back in binder
        </button>
      </div>
    </motion.div>
  );
}
