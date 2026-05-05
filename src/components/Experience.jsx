import { motion } from "framer-motion";
import { TIMELINE } from "../data/portfolioData";
import { fade } from "../utils/fade";

const CERTIFICATIONS = [
  { icon: "🏦", title: "Software Engineering Virtual Experience", org: "JPMorgan Chase & Co. · Forage · 2025" },
  { icon: "🛒", title: "Advanced Software Engineering Virtual Experience", org: "Walmart USA · Forage · 2025" },
  { icon: "☕", title: "Bank Customer Management System", org: "Udemy · Java / Spring Boot · 2025" },
];

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh">
            <span className="mono-label">04 · Experience & Education</span>
            <div className="sh-line" />
          </div>
        </motion.div>

        <div className="exp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px" }}>
          <div>
            <motion.h2 {...fade(0.1)} style={{ fontFamily: "var(--fd)", fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 300, letterSpacing: "-.02em", marginBottom: 36 }}>
              My <em style={{ color: "var(--gold)", fontStyle: "italic" }}>journey</em>
            </motion.h2>
            <div className="tl">
              {TIMELINE.map((item, index) => (
                <motion.div key={`${item.title}-${index}`} className="tl-item" {...fade(0.1 + index * 0.07)}>
                  <div className={`tl-dot${item.active ? " act" : ""}`} />
                  <div className="tl-date">{item.date}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-org">{item.org}</div>
                  <div className="tl-desc" style={{ marginBottom: 8 }}>{item.desc}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {item.tags.map((tag) => <span key={tag} className="tech-tag">{tag}</span>)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h2 {...fade(0.1)} style={{ fontFamily: "var(--fd)", fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 300, letterSpacing: "-.02em", marginBottom: 36 }}>
              <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Certifications</em> &amp; More
            </motion.h2>

            {CERTIFICATIONS.map((cert, index) => (
              <motion.div key={cert.title} className="cert-card" {...fade(0.15 + index * 0.1)}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>{cert.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 4 }}>{cert.title}</div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".07em", color: "var(--text-2)" }}>{cert.org}</div>
                </div>
              </motion.div>
            ))}

            <motion.div {...fade(0.5)} style={{ background: "var(--bg)", border: "1px solid var(--border)", padding: "20px", marginTop: 2 }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 14 }}>
                Additional Info
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "var(--text-2)", lineHeight: 1.7 }}>
                <div>🧩 Practicing DSA on LeetCode &amp; HackerRank regularly</div>
                <div>💪 Strengths: Problem-solving, Clean Code, Team Collaboration</div>
                <div>🎯 Interests: Gym, Bike Riding, Traveling</div>
                <div>📍 Open to: Remote / Hybrid / On-site roles in India</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.exp-grid{grid-template-columns:1fr!important;gap:48px!important}}`}</style>
    </section>
  );
}
