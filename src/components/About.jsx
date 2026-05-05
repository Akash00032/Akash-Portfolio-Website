import { motion } from "framer-motion";
import { LEARNING_NOW, ME } from "../data/portfolioData";
import { fade } from "../utils/fade";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh">
            <span className="mono-label">01 · About Me</span>
            <div className="sh-line" />
          </div>
        </motion.div>

        <div className="about-grid">
          <motion.div {...fade(0.1)}>
            <h2 style={{ fontFamily: "var(--fd)", fontSize: "clamp(32px,4.5vw,52px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-.02em", marginBottom: 22 }}>
              Crafting backend <em style={{ color: "var(--gold)", fontStyle: "italic" }}>excellence</em><br />with modern Java
            </h2>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, fontSize: 15, marginBottom: 14 }}>{ME.bio}</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.8, fontSize: 15, marginBottom: 24 }}>{ME.bio2}</p>

            <div style={{ marginBottom: 28 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 12 }}>
                Currently Exploring →
              </div>
              <div className="learning-grid">
                {LEARNING_NOW.map(({ label, icon }) => (
                  <div key={label} className="learn-badge">
                    <span className="learn-dot" />
                    <span>{icon} {label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
              {["Spring Boot", "Microservices", "React.js", "Apache Kafka", "Docker", "JWT"].map((tech) => (
                <span key={tech} style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".08em", border: "1px solid var(--border)", color: "var(--text-2)", padding: "5px 12px", borderRadius: 2 }}>
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={ME.resume} target="_blank" rel="noreferrer" className="btn-gold">↓ Download CV</a>
              <a href={ME.github} target="_blank" rel="noreferrer" className="btn-outline">⭐ GitHub Profile</a>
            </div>
          </motion.div>

          <div>
            <motion.div {...fade(0.15)}>
              <div className="stat-grid">
                {[
                  { v: "87.5%", l: "Chatbot accuracy", i: "🎯" },
                  { v: "400+", l: "Queries handled", i: "💬" },
                  { v: "80%+", l: "Test coverage", i: "🧪" },
                  { v: "40%", l: "Manual effort saved", i: "⚡" },
                  { v: "10+", l: "Projects shipped", i: "🚀" },
                  { v: "2", l: "Industry certs", i: "🏆" },
                ].map((item, index) => (
                  <motion.div key={item.l} className="stat-box" {...fade(0.15 + index * 0.06)}>
                    <div style={{ position: "absolute", top: 12, right: 14, fontSize: 26, opacity: 0.1 }}>{item.i}</div>
                    <div className="stat-val">{item.v}</div>
                    <div className="stat-lbl">{item.l}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fade(0.4)} style={{ marginTop: 16 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 12 }}>
                GitHub Activity
              </div>
              <div className="github-stats-grid">
                {[
                  { icon: "⭐", val: "10+", label: "Repositories" },
                  { icon: "🔀", val: "50+", label: "Commits (2025)" },
                  { icon: "🐛", val: "5+", label: "Issues Closed" },
                  { icon: "🤝", val: "3+", label: "Collaborations" },
                ].map((stat) => (
                  <div key={stat.label} className="gh-stat-card">
                    <div className="gh-icon">{stat.icon}</div>
                    <div>
                      <div className="gh-val">{stat.val}</div>
                      <div className="gh-lbl">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a href={ME.github} target="_blank" rel="noreferrer"
                style={{ display: "block", textAlign: "center", marginTop: 12, fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--gold)", transition: "opacity .3s" }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = ".7"}
                onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
              >
                View Full GitHub Profile ↗
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
