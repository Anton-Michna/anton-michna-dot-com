import { useState } from "react";
import { about, skills } from "../data";
import { FlipCard } from "./FlipCard";

export function Hero() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section id="top" className="wrap hero">
      <div className="hero-text">
        <p className="eyebrow">GRADED · AUTHENTICATED · ONE OF ONE</p>
        <h1 className="hero-name">
          ANTON
          <br />
          MICHNA
        </h1>
        <p className="hero-role">SOFTWARE ENGINEER</p>
        <p className="lede">
          Three years of experience building full-stack web applications. Flip the card for
          the full report.
        </p>
      </div>

      <div className="hero-card">
        <div className="slab">
          <div className="scuff" />
          <div className="slab-label">
            <div>
              <p className="f-label" style={{ fontSize: 11, fontWeight: 700 }}>
                2026 ROOKIE · A. MICHNA
              </p>
              <p style={{ fontSize: 18 }}>SOFTWARE ENGINEER #001</p>
            </div>
            <div className="grade">
              <p className="f-label" style={{ fontSize: 10 }}>
                MINT
              </p>
              <p className="f-display" style={{ fontSize: 34, lineHeight: 0.9 }}>
                9.5
              </p>
            </div>
          </div>

          <div style={{ marginTop: 12, height: 400 }}>
            <FlipCard
              flipped={flipped}
              className="h-full"
              frontClassName="card-front card-front-brick"
              front={
                <>
                  <div className="portrait">
                    <img src="/cards/headshot.jpg" alt="Anton Michna" />
                  </div>
                  <div className="card-name" style={{ fontSize: 36 }}>
                    ANTON MICHNA
                  </div>
                </>
              }
              back={
                <>
                  <p
                    className="f-display"
                    style={{ margin: 0, fontSize: 26, lineHeight: 1, color: "var(--slate)" }}
                  >
                    BUILDING THINGS THAT WORK
                  </p>
                  <p style={{ margin: 0, fontSize: 18, lineHeight: 1.05 }}>{about}</p>
                  <ul
                    aria-label="Skills"
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 4,
                      padding: 0,
                      listStyle: "none",
                    }}
                  >
                    {skills.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </>
              }
            />
          </div>
        </div>
        <button
          type="button"
          className="btn btn-gold"
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
        >
          Flip card
        </button>
      </div>
    </section>
  );
}
