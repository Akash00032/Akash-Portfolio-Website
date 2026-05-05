import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ME, PROJECTS } from "../data/portfolioData";
import { fade } from "../utils/fade";

const CATEGORIES = [["all", "All"], ["backend", "Backend"], ["fullstack", "Full Stack"], ["frontend", "Frontend"]];

export default function Projects() {
  const [category, setCategory] = useState("all");
  const filteredProjects = category === "all" ? PROJECTS : PROJECTS.filter((project) => project.cat === category);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh">
            <span className="mono-label">03 · Projects</span>
            <div className="sh-line" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <h2 style={{ fontFamily: "var(--fd)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 300, letterSpacing: "-.02em" }}>
              Selected <em style={{ color: "var(--gold)", fontStyle: "italic" }}>work</em>
            </h2>
            <a href={ME.github} target="_blank" rel="noreferrer"
              style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-2)", display: "flex", alignItems: "center", gap: 5, transition: "color .3s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-2)"}
            >
              All Projects on GitHub ↗
            </a>
          </div>
          <div className="filter-bar">
            {CATEGORIES.map(([value, label]) => (
              <button key={value} className={`f-btn${category === value ? " active" : ""}`} onClick={() => setCategory(value)}>{label}</button>
            ))}
          </div>
        </motion.div>

        <div className="proj-grid">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div key={project.name} className="proj-card"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: index * 0.06, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="proj-top-bar" />
                <div className="proj-img-wrap">
                  {project.img ? (
                    <img src={project.img} alt={project.name} className="proj-img" loading="lazy" />
                  ) : (
                    <div className="proj-placeholder">
                      <span style={{ fontSize: 44 }}>{project.emoji}</span>
                      <span style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-3)" }}>{project.type}</span>
                    </div>
                  )}
                </div>
                <div className="proj-body">
                  <div className="proj-type">{project.type}</div>
                  <h3 className="proj-name">{project.name}</h3>
                  <p className="proj-desc">{project.desc}</p>
                  {project.highlight && <div className="proj-highlight">✦ {project.highlight}</div>}
                  <div className="tech-tags">{project.tech.map((tag) => <span key={tag} className="tech-tag">{tag}</span>)}</div>
                  <div className="proj-links">
                    <a href={project.github} target="_blank" rel="noreferrer" className="proj-link">⭐ GitHub</a>
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="proj-link">↗ Live Demo</a>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
